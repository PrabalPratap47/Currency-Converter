import { useState } from "react";
import InputBox from "./components/InputBox"; // adjust default/ named export as needed
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState();
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState();

  const { rates: currencyInfo = {}, loading } = useCurrencyInfo(from); // destructured
  const options = Array.isArray(Object.keys(currencyInfo)) ? Object.keys(currencyInfo) : [];

  const swap = () => {
    // safe swap using functional updates
    setFrom((prevFrom) => {
      setTo(prevFrom);
      return to;
    });
    setAmount((prev) => {
      setConvertedAmount(prev);
      return convertedAmount;
    });
  };

  const convert = () => {
    const rate = currencyInfo?.[to];
    if (!rate) {
      // no rate yet — handle gracefully
      setConvertedAmount(0);
      return;
    }
    setConvertedAmount(Number(amount) * Number(rate));
  };

  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`,
      }}
    >
      <div className="w-full">
        <div className="p-4 text-lg max-w-md mx-auto border border-gray-600 rounded-lg p-5 backdrop-blur-sm bg-white/30">
        <p className="text-3xl text-center p-4 text-bold font-bold ">Get Your Currency Converted</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-1">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setFrom(currency)} // <- fixed
                selectCurrency={from}
                onAmountChange={(a) => setAmount(a)}
                currencyDisable={false}
              />
            </div>

            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5 cursor-pointer"
                onClick={swap}
              >
                Swap
              </button>
            </div>

            <div className="w-full mt-1 mb-4">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                currencyDisable={true} // disable typing in "To" box
              />
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg cursor-pointer">
              {loading ? "Loading rates..." : `Convert ${from.toUpperCase()} to ${to.toUpperCase()}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
