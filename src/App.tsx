import React, { useState, useEffect } from 'react';
import { Calculator, TrendingUp, TrendingDown, Wallet, RotateCcw, ChevronDown, ChevronUp, Settings2 } from 'lucide-react';

export default function App() {
  const [purchasePrice, setPurchasePrice] = useState<string>(() => {
    return localStorage.getItem('trading_purchasePrice') || '';
  });
  const [quantity, setQuantity] = useState<string>(() => {
    return localStorage.getItem('trading_quantity') || '';
  });
  const [sellingPrice, setSellingPrice] = useState<string>(() => {
    return localStorage.getItem('trading_sellingPrice') || '';
  });
  
  // Advanced fields
  const [showAdvanced, setShowAdvanced] = useState<boolean>(() => {
    return localStorage.getItem('trading_showAdvanced') === 'true';
  });
  const [buyCommission, setBuyCommission] = useState<string>(() => {
    return localStorage.getItem('trading_buyCommission') || '';
  });
  const [sellCommission, setSellCommission] = useState<string>(() => {
    return localStorage.getItem('trading_sellCommission') || '';
  });
  const [otherExpenses, setOtherExpenses] = useState<string>(() => {
    return localStorage.getItem('trading_otherExpenses') || '';
  });

  useEffect(() => {
    localStorage.setItem('trading_purchasePrice', purchasePrice);
  }, [purchasePrice]);

  useEffect(() => {
    localStorage.setItem('trading_quantity', quantity);
  }, [quantity]);

  useEffect(() => {
    localStorage.setItem('trading_sellingPrice', sellingPrice);
  }, [sellingPrice]);

  useEffect(() => {
    localStorage.setItem('trading_showAdvanced', String(showAdvanced));
  }, [showAdvanced]);

  useEffect(() => {
    localStorage.setItem('trading_buyCommission', buyCommission);
  }, [buyCommission]);

  useEffect(() => {
    localStorage.setItem('trading_sellCommission', sellCommission);
  }, [sellCommission]);

  useEffect(() => {
    localStorage.setItem('trading_otherExpenses', otherExpenses);
  }, [otherExpenses]);

  const handleReset = () => {
    setPurchasePrice('');
    setQuantity('');
    setSellingPrice('');
    setBuyCommission('');
    setSellCommission('');
    setOtherExpenses('');
  };

  const buy = parseFloat(purchasePrice) || 0;
  const qty = parseFloat(quantity) || 0;
  const sell = parseFloat(sellingPrice) || 0;
  
  const bComm = parseFloat(buyCommission) || 0;
  const sComm = parseFloat(sellCommission) || 0;
  const expenses = parseFloat(otherExpenses) || 0;

  const totalCapitalOut = (buy * qty) + bComm + expenses;
  const totalCapitalIn = (sell * qty) - sComm;
  
  const grossProfit = totalCapitalIn - totalCapitalOut;
  
  // Tax is only applied to positive capital gains
  const taxRate = 0.26;
  const taxAmount = grossProfit > 0 ? grossProfit * taxRate : 0;
  const netProfit = grossProfit - taxAmount;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(value);
  };

  const isProfit = grossProfit >= 0;

  const priceDiffPercentage = (buy > 0 && sellingPrice !== '') 
    ? ((sell - buy) / buy) * 100 
    : null;

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-4 font-sans text-neutral-900">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-neutral-200">
        
        {/* Header */}
        <div className="px-6 pt-6 md:px-8 md:pt-8 flex justify-between items-start">
          <div className="flex-1">
            <h1 className="text-xl font-semibold tracking-tight text-neutral-900 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-neutral-500" />
              Calcolatore Profitto Trading
            </h1>
          </div>
          <button
            onClick={handleReset}
            className="p-2 -mt-1 -mr-2 text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 rounded-full transition-colors focus:outline-none"
            title="Resetta campi"
            aria-label="Resetta campi"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 pt-4 md:pt-6 space-y-8">
          
          {/* Input Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="purchasePrice" className="block text-sm font-medium text-neutral-700">
                Prezzo di Acquisto
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-neutral-500 sm:text-sm">€</span>
                </div>
                <input
                  type="number"
                  id="purchasePrice"
                  min="0"
                  step="0.01"
                  className="block w-full pl-8 pr-3 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  placeholder="0.00"
                  value={purchasePrice}
                  onChange={(e) => setPurchasePrice(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="quantity" className="block text-sm font-medium text-neutral-700">
                Numero di Quote
              </label>
              <div className="relative">
                <input
                  type="number"
                  id="quantity"
                  min="0"
                  step="0.00001"
                  className="block w-full px-3 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  placeholder="0"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2 md:col-span-2">
              <div className="flex justify-between items-center">
                <label htmlFor="sellingPrice" className="block text-sm font-medium text-neutral-700">
                  Prezzo di Vendita
                </label>
                {priceDiffPercentage !== null && (
                  <span className={`text-sm font-medium flex items-center gap-1 ${priceDiffPercentage > 0 ? 'text-emerald-600' : priceDiffPercentage < 0 ? 'text-red-600' : 'text-neutral-500'}`}>
                    {priceDiffPercentage > 0 ? <TrendingUp className="w-3.5 h-3.5" /> : priceDiffPercentage < 0 ? <TrendingDown className="w-3.5 h-3.5" /> : null}
                    {priceDiffPercentage > 0 ? '+' : ''}{priceDiffPercentage.toFixed(2)}%
                  </span>
                )}
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-neutral-500 sm:text-sm">€</span>
                </div>
                <input
                  type="number"
                  id="sellingPrice"
                  min="0"
                  step="0.01"
                  className="block w-full pl-8 pr-3 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  placeholder="0.00"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="border border-neutral-200 rounded-xl overflow-hidden">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="w-full flex items-center justify-between p-4 bg-neutral-50 hover:bg-neutral-100 transition-colors text-sm font-medium text-neutral-700 focus:outline-none"
            >
              <span className="flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-neutral-500" />
                Opzioni Avanzate (Commissioni e Spese)
              </span>
              {showAdvanced ? <ChevronUp className="w-4 h-4 text-neutral-500" /> : <ChevronDown className="w-4 h-4 text-neutral-500" />}
            </button>
            
            {showAdvanced && (
              <div className="p-4 border-t border-neutral-200 bg-white grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label htmlFor="buyCommission" className="block text-xs font-medium text-neutral-600">
                    Comm. Acquisto
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                      <span className="text-neutral-500 sm:text-sm">€</span>
                    </div>
                    <input
                      type="number"
                      id="buyCommission"
                      min="0"
                      step="0.01"
                      className="block w-full pl-7 pr-2 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-sm"
                      placeholder="0.00"
                      value={buyCommission}
                      onChange={(e) => setBuyCommission(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="sellCommission" className="block text-xs font-medium text-neutral-600">
                    Comm. Vendita
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                      <span className="text-neutral-500 sm:text-sm">€</span>
                    </div>
                    <input
                      type="number"
                      id="sellCommission"
                      min="0"
                      step="0.01"
                      className="block w-full pl-7 pr-2 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-sm"
                      placeholder="0.00"
                      value={sellCommission}
                      onChange={(e) => setSellCommission(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="otherExpenses" className="block text-xs font-medium text-neutral-600">
                    Altre Spese
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                      <span className="text-neutral-500 sm:text-sm">€</span>
                    </div>
                    <input
                      type="number"
                      id="otherExpenses"
                      min="0"
                      step="0.01"
                      className="block w-full pl-7 pr-2 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-sm"
                      placeholder="0.00"
                      value={otherExpenses}
                      onChange={(e) => setOtherExpenses(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <hr className="border-neutral-200" />

          {/* Results Section */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-neutral-800">
              <Wallet className="w-5 h-5 text-neutral-500" />
              Risultati
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100">
                <p className="text-sm text-neutral-500 mb-1">Capitale in Uscita</p>
                <p className="text-lg font-medium">{formatCurrency(totalCapitalOut)}</p>
              </div>
              <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100">
                <p className="text-sm text-neutral-500 mb-1">Capitale in Entrata</p>
                <p className="text-lg font-medium">{formatCurrency(totalCapitalIn)}</p>
              </div>
            </div>

            <div className="bg-neutral-50 p-5 rounded-xl border border-neutral-200 space-y-4">
              <div className="flex justify-between items-center text-lg">
                <span className="text-neutral-600 font-medium">Profitto Lordo</span>
                <span className={`font-semibold flex items-center gap-1 ${isProfit ? 'text-emerald-600' : 'text-red-600'}`}>
                  {isProfit ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {formatCurrency(grossProfit)}
                </span>
              </div>
              
              <div className="flex justify-between items-center text-sm">
                <span className="text-neutral-500">Tasse (26% sulle plusvalenze)</span>
                <span className="text-rose-500 font-medium">
                  - {formatCurrency(taxAmount)}
                </span>
              </div>

              <div className="pt-4 border-t border-neutral-200">
                <div className="flex justify-between items-center text-xl">
                  <span className="font-bold text-neutral-800">Profitto Netto</span>
                  <span className={`font-bold ${isProfit ? 'text-emerald-600' : 'text-red-600'}`}>
                    {formatCurrency(netProfit)}
                  </span>
                </div>
                {totalCapitalOut > 0 ? (
                  <div className={`text-right text-xs font-semibold mt-1.5 ${netProfit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                    {netProfit >= 0 ? '+' : ''}{((netProfit / totalCapitalOut) * 100).toFixed(2)}% rispetto al capitale in uscita
                  </div>
                ) : null}
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
