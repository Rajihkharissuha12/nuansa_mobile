import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  useWindowDimensions,
  StyleSheet,
  Alert,
  Pressable,
  Modal,
  ActivityIndicator,
  FlatList,
} from "react-native";

import { products, categories } from "@/data/productsDummy";
import SearchBar from "@/components/Android/Kasir/SearchBar";
import CategoryTabs from "@/components/Android/Kasir/CategoryTabs";
import OrderTypeSelector from "@/components/Android/Kasir/OrderTypeSelector";
import CustomerInfoCard from "@/components/Android/Kasir/CustomerInfoCard";
import ProductGrid from "@/components/Android/Kasir/ProductGrid";
import CartSection, {
  CartItemType,
} from "@/components/Android/Kasir/CartSection";
import PaymentMethods from "@/components/Android/Kasir/PaymentMethods";
import SummaryCard from "@/components/Android/Kasir/SummaryCard";
import { Product } from "@/components/Android/Kasir/ProductCard";
import { formatCurrency } from "@/utils/currency";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  connectPrinter,
  getPairedPrinters,
  sendText,
} from "@/services/printer.service";
import { requestBluetoothPermissions } from "@/services/bluetooth-permission";
import { BleManager } from "react-native-ble-plx";

export default function KasirScreen() {
  const [cart, setCart] = useState<CartItemType[]>([]);
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [orderType, setOrderType] = useState<
    "Dine In" | "Take Away" | "Delivery"
  >("Dine In");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [showPrinterModal, setShowPrinterModal] = useState(false);
  const [connectedDevice, setConnectedDevice] = useState<any[]>([]);
  const [printers, setPrinters] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedPrinter, setSelectedPrinter] = useState<any>(null);
  const manager = new BleManager();

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;

      const matchSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [search, selectedCategory]);

  const checkBluetooth = () => {
    return new Promise((resolve) => {
      const sub = manager.onStateChange((state) => {
        if (state === "PoweredOn") {
          resolve(true);
          sub.remove();
        }

        if (state === "PoweredOff") {
          resolve(false);
          sub.remove();
        }
      }, true);
    });
  };

  const loadPrinters = async () => {
    try {
      setLoading(true);

      const isBluetoothOn = await checkBluetooth();

      if (!isBluetoothOn) {
        Alert.alert(
          "Bluetooth",
          "Bluetooth belum aktif. Silakan nyalakan terlebih dahulu.",
        );
        return;
      }

      const granted = await requestBluetoothPermissions();

      if (!granted) {
        Alert.alert("Permission", "Bluetooth permission diperlukan");
        return;
      }

      const devices = await getPairedPrinters();

      setPrinters(devices);
      setShowPrinterModal(true);
    } catch (error) {
      Alert.alert("Error", "Gagal mengambil printer");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPrinter = async (printer: any) => {
    try {
      await connectPrinter(printer.address);

      await AsyncStorage.setItem("DEFAULT_PRINTER", JSON.stringify(printer));

      setSelectedPrinter(printer);

      setConnectedDevice((prev) => {
        const exists = prev.find((p) => p.address === printer.address);

        if (exists) return prev; // jangan duplikat

        return [...prev, printer];
      });

      setShowPrinterModal(false);

      Alert.alert("Berhasil", `Terhubung ke ${printer.name}`);
    } catch (error) {
      Alert.alert("Error", "Gagal menghubungkan printer");
    }
  };

  const loadSavedPrinter = async () => {
    const printer = await AsyncStorage.getItem("DEFAULT_PRINTER");

    if (printer) {
      setSelectedPrinter(JSON.parse(printer));
    }

    if (!connectedDevice) {
      Alert.alert("Printer belum connect");
      return;
    }
  };

  const ensurePrinterConnected = async () => {
    try {
      // await connectPrinter(connectedDevice.address);
      return true;
    } catch {
      return false;
    }
  };

  useEffect(() => {
    loadSavedPrinter();
  }, []);

  const addToCart = (product: Product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart((prev) =>
        prev.map((item) =>
          item.id === product.id
            ? {
                ...item,
                qty: item.qty + 1,
              }
            : item,
        ),
      );
    } else {
      setCart((prev) => [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          qty: 1,
          note: "",
        },
      ]);
    }
  };

  const increaseQty = (id: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: item.qty + 1,
            }
          : item,
      ),
    );
  };

  const decreaseQty = (id: string) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? {
                ...item,
                qty: item.qty - 1,
              }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const deleteItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateNote = (id: string, note: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              note,
            }
          : item,
      ),
    );
  };

  const generateReceipt = ({
    cart,
    subtotal,
    tax,
    packingFee,
    total,
    orderType,
    paymentMethod,
  }: {
    cart: any[];
    subtotal: number;
    tax: number;
    packingFee: number;
    total: number;
    orderType: string;
    paymentMethod: string;
  }) => {
    const items = cart
      .map((item) => {
        const itemTotal = item.price * item.qty;

        return `
${item.qty}x ${item.name}
${formatCurrency(itemTotal)}
${item.note ? `Catatan: ${item.note}` : ""}
`;
      })
      .join("\n");

    const print1 = `
================================
          NUANSA POS
================================
Tanggal :
${new Date().toLocaleString("id-ID")}

Tipe Order :
${orderType}

Pembayaran :
${paymentMethod}
--------------------------------
${items}
--------------------------------
Subtotal
${formatCurrency(subtotal)}

Pajak
${formatCurrency(tax)}
--------------------------------
TOTAL
${formatCurrency(total)}
================================
Terima Kasih
Selamat Menikmati

`;
    const print2 = `
================================
          NUANSA POS
================================
Tanggal :
${new Date().toLocaleString("id-ID")}

Tipe Order :
${orderType}

Pembayaran :
${paymentMethod}
--------------------------------
${items}
--------------------------------
Subtotal
${formatCurrency(subtotal)}

Pajak
${formatCurrency(tax)}

Biaya Bungkus
${formatCurrency(packingFee)}
--------------------------------
TOTAL
${formatCurrency(total)}
================================
Terima Kasih
Selamat Menikmati

`;

    return packingFee > 0 ? print2 : print1;
  };

  const handleCheckout = async () => {
    try {
      if (cart.length === 0) {
        Alert.alert("Keranjang Kosong", "Tambahkan produk terlebih dahulu");

        return;
      }

      const subtotal = cart.reduce(
        (acc, item) => acc + item.price * item.qty,
        0,
      );

      const packingFee = orderType === "Take Away" ? cart.length * 1000 : 0;

      const tax = subtotal * 0.1;

      const total = subtotal + tax + packingFee;

      const transaction = {
        id: `TRX-${Date.now()}`,
        createdAt: new Date(),
        orderType,
        paymentMethod,
        cart,
        subtotal,
        tax,
        packingFee,
        total,
      };

      if (connectedDevice && Array.isArray(connectedDevice)) {
        const receipt = generateReceipt({
          cart,
          subtotal,
          tax,
          packingFee,
          total,
          orderType,
          paymentMethod,
        });

        for (const printer of connectedDevice) {
          try {
            const device = await connectPrinter(printer.address);

            await sendText(receipt);

            await device.disconnect();

            // sedikit delay biar Bluetooth stabil
            await new Promise((r) => setTimeout(r, 300));
          } catch (err) {
            console.log("Print gagal di printer:", printer.name);
          }
        }
      }

      Alert.alert("Berhasil", "Transaksi berhasil diproses");

      setCart([]);
    } catch (error) {
      console.log(error);

      Alert.alert("Error", "Gagal memproses transaksi");
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 40,
        }}
      >
        {/* Header */}

        <View style={styles.header}>
          <View
            style={{
              flex: 2,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* LEFT SIDE */}
            <View>
              <Text style={styles.title}>Kasir</Text>

              <Text style={styles.subtitle}>TRX-20260605-001 • 14:35 WIB</Text>
            </View>

            {/* RIGHT SIDE */}
            <Pressable onPress={loadPrinters} style={styles.printerButton}>
              <Text style={styles.printerButtonText}>Printer</Text>
            </Pressable>
          </View>

          {selectedPrinter ? (
            <View
              style={{
                marginTop: 12,
                padding: 12,
                backgroundColor: "#DCFCE7",
                borderRadius: 12,
              }}
            >
              <Text>Printer Aktif: {selectedPrinter.address}</Text>
            </View>
          ) : (
            <View
              style={{
                marginTop: 12,
                padding: 12,
                backgroundColor: "#FEE2E2",
                borderRadius: 12,
              }}
            >
              <Text>Printer Belum Aktif</Text>
            </View>
          )}
        </View>

        <Modal visible={showPrinterModal} animationType="slide" transparent>
          <View
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.4)",
              justifyContent: "center",
              padding: 20,
            }}
          >
            <View
              style={{
                backgroundColor: "#FFF",
                borderRadius: 24,
                maxHeight: "70%",
                padding: 20,
              }}
            >
              <Text
                style={{
                  fontSize: 22,
                  fontWeight: "700",
                  marginBottom: 20,
                }}
              >
                Pilih Printer
              </Text>

              {loading ? (
                <ActivityIndicator />
              ) : (
                <FlatList
                  data={printers}
                  keyExtractor={(item) => item.address}
                  renderItem={({ item }) => (
                    <Pressable
                      onPress={() => handleSelectPrinter(item)}
                      style={{
                        padding: 16,
                        borderRadius: 14,
                        backgroundColor: "#F8FAFC",
                        marginBottom: 10,
                      }}
                    >
                      <Text
                        style={{
                          fontWeight: "600",
                        }}
                      >
                        {item.name}
                      </Text>

                      <Text
                        style={{
                          color: "#64748B",
                          marginTop: 4,
                        }}
                      >
                        {item.address}
                      </Text>
                    </Pressable>
                  )}
                />
              )}

              <Pressable
                onPress={() => setShowPrinterModal(false)}
                style={{
                  marginTop: 16,
                  backgroundColor: "#EF4444",
                  padding: 14,
                  borderRadius: 12,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    color: "#FFF",
                    fontWeight: "700",
                  }}
                >
                  Tutup
                </Text>
              </Pressable>
            </View>
          </View>
        </Modal>

        {/* Search */}

        <SearchBar value={search} onChangeText={setSearch} />

        {/* Category */}

        <CategoryTabs
          categories={categories}
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {/* Order Type */}

        <OrderTypeSelector value={orderType} onChange={setOrderType} />

        {/* Customer */}

        <CustomerInfoCard />

        {/* Tablet Layout */}

        {isTablet ? (
          <View style={styles.tabletLayout}>
            <View style={styles.leftSection}>
              <ProductGrid products={filteredProducts} onAdd={addToCart} />
            </View>

            <View style={styles.rightSection}>
              <CartSection
                cart={cart}
                onIncrease={increaseQty}
                onDecrease={decreaseQty}
                onDelete={deleteItem}
                onUpdateNote={updateNote}
                onHold={() => console.log("hold")}
                onRecall={() => console.log("recall")}
                onSplit={() => console.log("split")}
              />

              <PaymentMethods
                selected={paymentMethod}
                onSelect={setPaymentMethod}
              />

              <SummaryCard
                cart={cart}
                orderType={orderType}
                discount={10000}
                serviceCharge={5000}
                onCheckout={handleCheckout}
                onRefund={() => console.log("refund")}
                onPrint={() => console.log("print")}
              />
            </View>
          </View>
        ) : (
          <>
            <ProductGrid products={filteredProducts} onAdd={addToCart} />

            <CartSection
              cart={cart}
              onIncrease={increaseQty}
              onDecrease={decreaseQty}
              onDelete={deleteItem}
              onUpdateNote={updateNote}
              onHold={() => console.log("hold")}
              onRecall={() => console.log("recall")}
              onSplit={() => console.log("split")}
            />

            <PaymentMethods
              selected={paymentMethod}
              onSelect={setPaymentMethod}
            />

            <SummaryCard
              cart={cart}
              orderType={orderType}
              discount={10000}
              serviceCharge={5000}
              onCheckout={handleCheckout}
              onRefund={() => console.log("refund")}
              onPrint={() => console.log("print")}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },

  printerButton: {
    backgroundColor: "#2563EB",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },

  printerButtonText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 14,
  },

  header: {
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#0F172A",
  },

  subtitle: {
    marginTop: 4,
    color: "#64748B",
  },

  tabletLayout: {
    flexDirection: "row",
    gap: 16,
    marginTop: 10,
  },

  leftSection: {
    flex: 1.6,
  },

  rightSection: {
    width: 400,
    gap: 16,
  },
});
