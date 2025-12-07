import { Share2, MessageCircle, Facebook, Instagram, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Meal } from '../types';

interface ShareButtonsProps {
  meal: Meal;
}

export default function ShareButtons({ meal }: ShareButtonsProps) {
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  const formatMealText = () => {
    const ingredients = meal.ingredients.join(', ');
    const instructions = meal.instructions.map((inst, idx) => `${idx + 1}. ${inst}`).join('\n');
    
    return `🍽️ ${meal.name}\n\n${meal.description}\n\n📋 Ingredients:\n${ingredients}\n\n👨‍🍳 Instructions:\n${instructions}\n\n⏱️ Prep: ${meal.prepTime} min | Cook: ${meal.cookTime} min\n👥 Servings: ${meal.servings}\n🔥 Calories: ${meal.nutrition.calories} cal\n\nShared from Meal Planner App`;
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = formatMealText();

  const handleWhatsApp = () => {
    const text = encodeURIComponent(shareText);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleSMS = () => {
    const text = encodeURIComponent(shareText);
    window.open(`sms:?body=${text}`, '_blank');
  };

  const handleFacebook = () => {
    const url = encodeURIComponent(shareUrl);
    const quote = encodeURIComponent(`${meal.name} - ${meal.description}`);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${quote}`, '_blank', 'width=600,height=400');
  };

  const handleCopyLink = async () => {
    try {
      const fullText = `${shareText}\n\n🔗 ${shareUrl}`;
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = `${shareText}\n\n🔗 ${shareUrl}`;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleInstagram = () => {
    // Instagram doesn't support direct URL sharing, so we'll copy the text
    // Users can paste it into Instagram manually
    handleCopyLink();
    alert('Recipe copied! You can now paste it into Instagram. Note: Instagram requires you to share images manually.');
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowShareMenu(!showShareMenu)}
        className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
        title="Share this recipe"
      >
        <Share2 size={16} />
        <span>Share</span>
      </button>

      {showShareMenu && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowShareMenu(false)}
          />
          <div className="absolute right-0 mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-2 z-50 min-w-[200px]">
            <div className="space-y-1">
              <button
                onClick={() => {
                  handleWhatsApp();
                  setShowShareMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <MessageCircle className="text-white" size={18} />
                </div>
                <span className="text-gray-700 dark:text-gray-300 font-medium">WhatsApp</span>
              </button>

              <button
                onClick={() => {
                  handleSMS();
                  setShowShareMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <MessageCircle className="text-white" size={18} />
                </div>
                <span className="text-gray-700 dark:text-gray-300 font-medium">Text/SMS</span>
              </button>

              <button
                onClick={() => {
                  handleFacebook();
                  setShowShareMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-[#1877F2] rounded-full flex items-center justify-center">
                  <Facebook className="text-white" size={18} />
                </div>
                <span className="text-gray-700 dark:text-gray-300 font-medium">Facebook</span>
              </button>

              <button
                onClick={() => {
                  handleInstagram();
                  setShowShareMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-pink-50 dark:hover:bg-pink-900/20 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-full flex items-center justify-center">
                  <Instagram className="text-white" size={18} />
                </div>
                <span className="text-gray-700 dark:text-gray-300 font-medium">Instagram</span>
              </button>

              <div className="border-t border-gray-200 dark:border-gray-700 my-1" />

              <button
                onClick={() => {
                  handleCopyLink();
                  setShowShareMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                {copied ? (
                  <>
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="text-white" size={18} />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300 font-medium">Copied!</span>
                  </>
                ) : (
                  <>
                    <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center">
                      <Copy className="text-white" size={18} />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300 font-medium">Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

