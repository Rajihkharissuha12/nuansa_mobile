import RNBluetoothClassic, {
  BluetoothDevice,
} from "react-native-bluetooth-classic";

let connectedPrinter: BluetoothDevice | null = null;

export async function getPairedPrinters() {
  try {
    return await RNBluetoothClassic.getBondedDevices();
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function connectPrinter(address: string) {
  connectedPrinter = await RNBluetoothClassic.connectToDevice(address);

  return connectedPrinter;
}

export async function sendText(text: string) {
  if (!connectedPrinter) {
    throw new Error("Printer belum terhubung");
  }

  return await connectedPrinter.write(text);
}
