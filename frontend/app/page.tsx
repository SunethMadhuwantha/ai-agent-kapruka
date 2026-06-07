"use client";

import { useState } from "react";
import { sendMessage } from "@/src/lib/api";
import { 
  ShoppingBag, 
  Heart, 
  Send, 
  Loader2, 
  Trash2, 
  X, 
  Bot, 
  User, 
  ExternalLink 
} from "lucide-react";

type Message =
  | { role: "user"; text: string }
  | { role: "bot"; data: BotPayload };

type Product = {
  id: string;
  name: string;
  price: number;
  url: string;
  image?: string; // Optional field in case your backend starts sending it
};

type BotPayload = {
  type: "text" | "products";
  message?: string;
  products?: Product[];
};

export default function Home() {
  const [cart, setCart] = useState<Product[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userText = input;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setLoading(true);

    try {
      const res = await sendMessage(userText);
      const botData = res.data?.data ?? res.data;

      setMessages((prev) => [
        ...prev,
        { role: "bot", data: botData },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          data: { type: "text", message: "Failed to connect to Kapruka AI. Please try again." },
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product]
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans text-slate-800 antialiased">
      
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-slate-900 text-white shadow-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🇱🇰</span>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Kapruka AI Shop
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Wishlist Badge */}
            <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700 text-sm">
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span className="font-medium text-slate-200">{wishlist.length}</span>
            </div>

            {/* Cart Trigger Button */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-1.5 rounded-full font-semibold transition-all shadow-sm active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart</span>
              <span className="bg-slate-950 text-white text-xs px-2 py-0.5 rounded-full">
                {cart.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 flex flex-col min-h-0">
        
        {/* CHAT THREAD */}
        <div className="flex-1 overflow-y-auto space-y-6 pb-6 pr-2 scrollbar-thin">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-200 rounded-2xl bg-white mt-10">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-4">
                <Bot className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="font-bold text-lg text-slate-800">Welcome to Kapruka AI</h3>
              <p className="text-slate-500 text-sm max-w-sm mt-1">
                Type what you're looking for below (e.g., "Show me Sri Lankan tea packs" or "Birthday cakes").
              </p>
            </div>
          )}

          {messages.map((m, i) => (
            <div 
              key={i} 
              className={`flex gap-3 max-w-4xl ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.role !== "user" && (
                <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-sm">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`space-y-1 ${m.role === "user" ? "max-w-[80%]" : "w-full"}`}>
                {m.role === "user" ? (
                  <div className="bg-slate-800 text-white px-4 py-2.5 rounded-2xl rounded-tr-none shadow-sm text-sm">
                    {m.text}
                  </div>
                ) : (
                  <RenderBot
                    payload={m.data}
                    cart={cart}
                    setCart={setCart}
                    wishlist={wishlist}
                    onWishlistToggle={toggleWishlist}
                  />
                )}
              </div>

              {m.role === "user" && (
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 shrink-0 shadow-sm">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 items-center text-slate-400 text-sm">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                <Loader2 className="w-4 h-4 animate-spin text-slate-500" />
              </div>
              <span>Searching Kapruka shelves...</span>
            </div>
          )}
        </div>

        {/* INPUT INTERFACE */}
        <div className="bg-white p-3 rounded-2xl shadow-lg border border-slate-200 mt-2">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-2 items-center"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AI to find products (e.g. chocolates, electronics, fruits...)"
              className="flex-1 px-4 py-3 bg-slate-50 text-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm border border-transparent transition-all"
            />
            <button 
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 text-white p-3 rounded-xl transition-all shadow-sm shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </main>

      {/* SIDE CART DRAW-OUT */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-6 animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 font-bold text-lg">
                <ShoppingBag className="w-5 h-5 text-amber-500" />
                <span>Your Cart ({cart.length})</span>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)} 
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-400">
                  <ShoppingBag className="w-12 h-12 stroke-[1.5] mb-2" />
                  <p className="text-sm">Your cart is empty</p>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="min-w-0 flex-1 pr-3">
                      <p className="text-sm font-semibold truncate text-slate-800">{item.name}</p>
                      <p className="text-xs font-bold text-orange-600 mt-0.5">LKR {Number(item.price).toLocaleString()}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-400 hover:text-rose-500 p-2 rounded-lg hover:bg-rose-50 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <div className="flex justify-between items-center font-bold text-slate-900">
                  <span>Total Amount:</span>
                  <span className="text-xl text-orange-600">
                    LKR {cart.reduce((sum, item) => sum + Number(item.price), 0).toLocaleString()}
                  </span>
                </div>
                <button className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-md transition-all active:scale-[0.99]">
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- BOT PRODUCT CARDS COMPONENT ---------------- */

interface RenderBotProps {
  payload: BotPayload;
  cart: Product[];
  setCart: React.Dispatch<React.SetStateAction<Product[]>>;
  wishlist: Product[];
  onWishlistToggle: (product: Product) => void;
}

function RenderBot({
  payload,
  cart,
  setCart,
  wishlist,
  onWishlistToggle,
}: RenderBotProps) {
  
  const content = (payload as any).data ?? payload;

  if (content.type === "text") {
    return (
      <div className="bg-white border border-slate-200 text-slate-800 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm text-sm inline-block max-w-[85%]">
        {content.message}
      </div>
    );
  }

  const products: Product[] = content.products || [];

  if (!products.length) {
    return (
      <div className="bg-white border border-slate-200 text-slate-500 italic px-4 py-3 rounded-2xl rounded-tl-none shadow-sm text-sm inline-block">
        No matched products found on store.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full pt-1">
      {products.map((p) => {
        const isWish = wishlist.some((item) => item.id === p.id);
        const inCartCount = cart.filter((item) => item.id === p.id).length;

        // 1. DYNAMIC IMAGE RESOLUTION FROM THE VIEW LINK
        let itemImageCode = String(p.id).trim();
        
        if (p.url) {
          // If the URL contains an ID parameter like ?id=12345
          const urlObj = p.url.includes("http") ? new URL(p.url) : new URL(p.url, "https://www.kapruka.com");
          const idParam = urlObj.searchParams.get("id");
          
          if (idParam) {
            itemImageCode = idParam;
          } else {
            // If it's a pretty routing URL like /buyonline/category-name/bp/12345, grab the last segment
            const segments = urlObj.pathname.split("/");
            const lastSegment = segments[segments.length - 1];
            if (lastSegment && !isNaN(Number(lastSegment))) {
              itemImageCode = lastSegment;
            }
          }
        }

        // Primary live production URL mapped directly from their main web server
        const realKaprukaImage = `https://www.kapruka.com/webimages/product/${itemImageCode}.jpg`;

        return (
          <div 
            key={p.id} 
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col hover:shadow-md transition-all group duration-200"
          >
            {/* REAL PRODUCT IMAGE HOUSING */}
            <div className="h-42 bg-white overflow-hidden relative p-3 flex items-center justify-center border-b border-slate-100">
              <img
                src={realKaprukaImage}
                alt={p.name}
                className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  const imgElement = e.target as HTMLImageElement;
                  // Backup try: Sometimes Kapruka stores specific items under lowercase variants or subfolders
                  if (imgElement.src === realKaprukaImage) {
                    imgElement.src = `https://www.kapruka.com/webimages/cakes/${itemImageCode}.jpg`;
                  } else if (imgElement.src.includes("/cakes/")) {
                    // Final static visual fallback if both live directories miss the item asset
                    imgElement.src = "https://www.kapruka.com/images/logo_kapruka_header.png";
                  }
                }}
              />
              {inCartCount > 0 && (
                <span className="absolute top-2 left-2 bg-slate-900/90 backdrop-blur-xs text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md">
                  In Cart ({inCartCount})
                </span>
              )}
            </div>

            {/* DETAILS */}
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-800 line-clamp-2 min-h-[40px] leading-tight group-hover:text-indigo-600 transition-colors">
                  {p.name}
                </h4>
                <div className="text-base font-black text-orange-600">
                  LKR {Number(p.price).toLocaleString()}
                </div>
              </div>

              {/* ACTION TOOLBAR */}
              <div className="space-y-2 pt-1">
                <div className="flex gap-2">
                  <button
                    onClick={() => setCart((prev) => [...prev, p])}
                    className="flex-1 text-xs py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-lg transition-colors shadow-2xs"
                  >
                    Add to Cart
                  </button>

                  <button
                    onClick={() => onWishlistToggle(p)}
                    className={`p-2 rounded-lg border text-xs transition-all active:scale-90 flex items-center justify-center ${
                      isWish 
                        ? "bg-rose-50 border-rose-200 text-rose-500" 
                        : "bg-white border-slate-200 text-slate-400 hover:text-rose-500"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWish ? "fill-rose-500" : ""}`} />
                  </button>
                </div>

                <a 
                  href={p.url.startsWith("http") ? p.url : `https://www.kapruka.com${p.url}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1 text-[11px] text-indigo-600 hover:text-indigo-800 font-semibold py-1 border border-dashed border-slate-100 rounded-md bg-slate-50 hover:bg-indigo-50/50 transition-all"
                >
                  <span>View Product Details</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}