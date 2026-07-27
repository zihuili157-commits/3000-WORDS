'use client';

import { useState } from 'react';
import { useProgress } from '@/hooks/useProgress';
import { useAuth } from '@/hooks/useAuth';
import { ArrowLeft, Plus, ShoppingBag, Coins, Trash2, Check, X } from 'lucide-react';
import Link from 'next/link';

export default function ShopPage() {
  const { user } = useAuth();
  const { progress, addShopItem, purchaseShopItem, removeShopItem, spendCoins } = useProgress(user?.id);
  const [newItemName, setNewItemName] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [justPurchased, setJustPurchased] = useState<string | null>(null);

  const handleAdd = () => {
    if (!newItemName.trim()) return;
    addShopItem(newItemName.trim());
    setNewItemName('');
    setShowAddForm(false);
  };

  const handlePurchase = (itemId: string) => {
    const success = purchaseShopItem(itemId);
    if (success) {
      setJustPurchased(itemId);
      setTimeout(() => setJustPurchased(null), 2000);
    }
  };

  const unpurchased = progress.shopItems.filter((i) => !i.purchased);
  const purchased = progress.shopItems.filter((i) => i.purchased);

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <Link href="/" className="text-gray-600 hover:text-gray-900">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900">物资商店</h1>
        <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full">
          <Coins className="w-4 h-4 text-yellow-500" />
          <span className="font-bold text-yellow-700">{progress.coins}</span>
        </div>
      </div>

      {/* Add Item */}
      <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-5 shadow-sm border border-pink-100 mb-5">
        <div className="flex items-center gap-3 mb-3">
          <ShoppingBag className="w-6 h-6 text-pink-500" />
          <div>
            <p className="font-bold text-gray-900">添加心愿物品</p>
            <p className="text-xs text-gray-500">添加你想在现实中购买的物品，用金币兑换</p>
          </div>
        </div>

        {showAddForm ? (
          <div className="flex gap-2">
            <input
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              placeholder="输入物品名称..."
              className="flex-1 px-4 py-2 rounded-xl border border-gray-200 outline-none focus:border-pink-400 text-sm"
              autoFocus
            />
            <button onClick={handleAdd} className="px-4 py-2 bg-pink-500 text-white rounded-xl font-bold text-sm hover:bg-pink-600">
              添加
            </button>
            <button onClick={() => setShowAddForm(false)} className="px-3 py-2 bg-gray-100 rounded-xl">
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full py-3 bg-white rounded-xl border-2 border-dashed border-pink-200 text-pink-500 font-bold text-sm hover:bg-pink-50 transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" /> 添加新物品
          </button>
        )}
      </div>

      {/* Unpurchased Items */}
      {unpurchased.length > 0 && (
        <div className="mb-5">
          <h2 className="font-bold text-gray-900 mb-3">心愿清单</h2>
          <div className="space-y-3">
            {unpurchased.map((item) => {
              const canAfford = progress.coins >= item.price;
              const isJustPurchased = justPurchased === item.id;

              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl p-4 shadow-sm border transition-all ${
                    isJustPurchased ? 'border-green-400 bg-green-50' : 'border-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{item.name}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Coins className="w-3 h-3 text-yellow-500" />
                        <span className="text-sm font-bold text-yellow-600">{item.price}</span>
                        <span className="text-xs text-gray-400 ml-1">金币</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handlePurchase(item.id)}
                      disabled={!canAfford}
                      className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                        canAfford
                          ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:opacity-90 active:scale-95'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {canAfford ? '兑换' : '金币不足'}
                    </button>
                    <button
                      onClick={() => removeShopItem(item.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  {isJustPurchased && (
                    <div className="mt-3 p-3 bg-green-100 rounded-xl text-center">
                      <Check className="w-5 h-5 text-green-600 inline-block mr-2" />
                      <span className="text-green-700 font-bold text-sm">
                        兑换成功！去现实中购买吧 🎉
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Purchased Items */}
      {purchased.length > 0 && (
        <div>
          <h2 className="font-bold text-gray-900 mb-3">已兑换</h2>
          <div className="space-y-2">
            {purchased.map((item) => (
              <div key={item.id} className="bg-gray-50 rounded-xl p-3 flex items-center gap-3">
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-gray-600 line-through flex-1">{item.name}</span>
                <span className="text-xs text-gray-400">{item.price} 金币</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {progress.shopItems.length === 0 && (
        <div className="text-center py-8">
          <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">还没有添加物品</p>
          <p className="text-sm text-gray-400 mt-1">添加你想买的物品，用学习赚的金币兑换吧！</p>
        </div>
      )}

      {/* Coin Info */}
      <div className="mt-6 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-3">金币获取方式</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">完成每日任务（学50词）</span>
            <span className="text-yellow-600 font-bold">+50 金币</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">连续打卡 3 天</span>
            <span className="text-yellow-600 font-bold">+10 金币</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">连续打卡 7 天</span>
            <span className="text-yellow-600 font-bold">+30 金币</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">连续打卡 30 天</span>
            <span className="text-yellow-600 font-bold">+100 金币</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">闯关通关（根据星级）</span>
            <span className="text-yellow-600 font-bold">+15~35 金币</span>
          </div>
        </div>
      </div>
    </div>
  );
}
