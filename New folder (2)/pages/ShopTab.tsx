
import React, { useState, useEffect } from 'react';
import { Wallet, Calculator, X, Gem, MousePointer2, Zap, Shield, Bot, Crown } from 'lucide-react';
import { GameState, NFTItem } from '../types';
import { SHOP_NFTS } from '../constants';

interface ShopTabProps {
  gameState: GameState;
  buyPack: (tokenAmount: number, usdCost: number, currency: string) => void;
  buyNFT: (nft: NFTItem) => void;
  t: any;
}

export const ShopTab: React.FC<ShopTabProps> = ({ gameState, buyPack, buyNFT, t }) => {
  const [activeSection, setActiveSection] = useState<'tokens' | 'nfts'>('tokens');
  const [spendAmount, setSpendAmount] = useState<string>('');
  const [selectedCurrency, setSelectedCurrency] = useState<'USDT' | 'ETH' | 'BNB' | 'TON'>('TON');
  const [connectedWallet, setConnectedWallet] = useState<'metamask' | 'ton' | null>(null);
  const [showWalletModal, setShowWalletModal] = useState(false);

  const handlePurchase = () => {
      if (!connectedWallet) { setShowWalletModal(true); return; }
      const cost = parseFloat(spendAmount);
      if (!cost) return;
      buyPack(cost * 1000, cost, selectedCurrency);
  };

  return (
    <div className="px-4 pt-6 pb-36 h-full overflow-y-auto custom-scrollbar relative bg-gradient-to-b from-[#1a0f2e] via-[#1a1a1a] to-black">
      
      {/* Decorative Rich Sloth Background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <img src="https://images.unsplash.com/photo-1541014741259-de529411b96a?q=80&w=1974&auto=format&fit=crop" className="w-full h-full object-cover" alt="Shop Sloth" />
      </div>

      <div className="flex justify-between items-center mb-6 z-10 relative">
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-wider">{t.shop}</h2>
            <div className="flex items-center gap-1">
                <Crown size={12} className="text-lazy-gold" />
                <p className="text-xs text-lazy-gold font-bold">{activeSection === 'tokens' ? t.presale : t.featuredItems}</p>
            </div>
          </div>
          <button onClick={() => connectedWallet ? setConnectedWallet(null) : setShowWalletModal(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black bg-lazy-gold text-black shadow-lg shadow-lazy-gold/20 active:scale-95 transition-all">
            <Wallet size={14} /> <span>{connectedWallet ? 'Connected' : t.connectWallet}</span>
          </button>
      </div>

      <div className="flex bg-black/50 backdrop-blur-md p-1.5 rounded-2xl mb-8 border border-white/10 relative z-10">
          <button onClick={() => setActiveSection('tokens')} className={`flex-1 py-3 text-sm font-black rounded-xl transition-all z-10 ${activeSection === 'tokens' ? 'text-black' : 'text-gray-400'}`}>{t.tokenSale}</button>
          <button onClick={() => setActiveSection('nfts')} className={`flex-1 py-3 text-sm font-black rounded-xl transition-all z-10 ${activeSection === 'nfts' ? 'text-black' : 'text-gray-400'}`}>{t.nftMarket}</button>
          <div className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-lazy-gold rounded-xl transition-all duration-300 ${activeSection === 'tokens' ? 'left-1.5' : 'left-[calc(50%+4.5px)]'}`}></div>
      </div>

      <div className="z-10 relative">
        {activeSection === 'tokens' ? (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center gap-2 mb-6 text-lazy-gold"><Calculator size={22} /> <h3 className="font-black text-lg">{t.purchaseCalc}</h3></div>
              <div className="space-y-5">
                  <div className="relative">
                      <input type="number" value={spendAmount} onChange={(e) => setSpendAmount(e.target.value)} placeholder="0.00" className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-5 text-white text-xl font-mono outline-none focus:border-lazy-gold transition-colors" />
                      <div className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 font-bold">TON</div>
                  </div>
                  <div className="bg-lazy-gold/5 border border-lazy-gold/20 rounded-2xl p-4 text-center">
                      <div className="text-xs text-gray-400 mb-1 font-bold">{t.getEstimated}</div>
                      <div className="text-3xl font-black text-lazy-gold font-mono">{(parseFloat(spendAmount) * 1000 || 0).toLocaleString()} <span className="text-sm text-white">{gameState.config.coinName}</span></div>
                  </div>
                  <button onClick={handlePurchase} className="w-full font-black py-4 rounded-2xl bg-gradient-to-r from-lazy-gold to-orange-400 text-black text-lg shadow-xl shadow-lazy-gold/10 hover:brightness-110 active:scale-[0.98] transition-all">{connectedWallet ? t.buyNow : t.connectFirst}</button>
              </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
              {SHOP_NFTS.map(nft => (
                  <div key={nft.id} className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden group hover:border-lazy-gold/50 transition-all">
                      <div className="relative h-44">
                        <img src={nft.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                            <h3 className="font-black text-white text-lg">{nft.name}</h3>
                            <div className="flex items-center gap-1 text-lazy-gold text-xs font-bold">
                                <Zap size={12} fill="currentColor" /> {nft.benefit}
                            </div>
                        </div>
                      </div>
                      <div className="p-5 flex items-center justify-between">
                          <p className="text-xs text-gray-400 flex-1 mr-4">{nft.description}</p>
                          <button onClick={() => buyNFT(nft)} className="bg-lazy-gold text-black px-4 py-2 rounded-xl font-black text-sm whitespace-nowrap active:scale-95 shadow-md">
                            {nft.price} {nft.currency}
                          </button>
                      </div>
                  </div>
              ))}
          </div>
        )}
      </div>

      {showWalletModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md px-4 animate-in fade-in">
            <div className="bg-[#1a1a1a] w-full max-w-sm rounded-3xl border border-white/10 p-8 relative shadow-2xl">
                <button onClick={() => setShowWalletModal(false)} className="absolute top-5 right-5 text-gray-500 hover:text-white transition-colors"><X size={24} /></button>
                <h3 className="text-2xl font-black text-white mb-8 text-center">{t.connectWallet}</h3>
                <div className="space-y-4">
                    <button onClick={() => {setConnectedWallet('ton'); setShowWalletModal(false);}} className="w-full flex items-center justify-between bg-[#0098EA]/10 p-5 rounded-2xl border border-[#0098EA]/30 hover:bg-[#0098EA]/20 transition-all"><div className="flex items-center gap-4"><div className="w-12 h-12 bg-[#0098EA] rounded-full flex items-center justify-center shadow-lg shadow-[#0098EA]/30"><Gem size={24} fill="white" className="text-white" /></div><span className="text-white font-black text-lg">TON Wallet</span></div></button>
                    <button onClick={() => {setConnectedWallet('metamask'); setShowWalletModal(false);}} className="w-full flex items-center justify-between bg-[#F6851B]/10 p-5 rounded-2xl border border-[#F6851B]/30 hover:bg-[#F6851B]/20 transition-all"><div className="flex items-center gap-4"><div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"><MousePointer2 size={24} className="text-[#F6851B]" /></div><span className="text-white font-black text-lg">MetaMask</span></div></button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};
