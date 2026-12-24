import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FRIES_TYPES,
  IMAGES,
  RATING_LABELS,
  SAUCE_OPTIONS,
  UPLOAD_SAMPLE_PHOTOS,
} from '../data/seed';
import type { FriesShop } from '../types';
import { FriesImage } from '../components/FriesImage';
import { Icon } from '../components/Icon';

interface UploadScreenProps {
  prefillShop?: FriesShop | null;
  onClearPrefill?: () => void;
  onPublished: () => void;
}

const UPLOAD_TYPES = FRIES_TYPES.filter((t) => t !== '捲捲薯條');

export function UploadScreen({
  prefillShop,
  onClearPrefill,
  onPublished,
}: UploadScreenProps) {
  const { createPost, showToast } = useApp();

  const [photoUrl, setPhotoUrl] = useState<string>(IMAGES.skinOnHerb);
  const [shopName, setShopName] = useState('Rustic Potato 大安店 · 迷迭香帶皮厚薯');
  const [caption, setCaption] = useState(
    '帶皮厚切吃起來超有馬鈴薯甜味，外皮酥香帶有淡淡迷迭香氣，沾蜂蜜芥末醬剛剛好！'
  );
  const [selectedType, setSelectedType] = useState('帶皮薯條');
  const [selectedSauces, setSelectedSauces] = useState<string[]>(['蜂蜜芥末醬']);
  const [rating, setRating] = useState(5);
  const [published, setPublished] = useState(false);

  const albumInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!prefillShop) return;
    setShopName(`${prefillShop.name} · ${prefillShop.signatureDish}`);
    setPhotoUrl(prefillShop.imageUrl);
    setSelectedType(
      UPLOAD_TYPES.includes(prefillShop.category) ? prefillShop.category : '經典細薯條'
    );
    setSelectedSauces(prefillShop.sauces.slice(0, 2));
    setCaption('');
    onClearPrefill?.();
  }, [prefillShop, onClearPrefill]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('請選擇圖片格式的檔案');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoUrl(reader.result);
        showToast('已更新預覽照片');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const toggleSauce = (sauce: string) => {
    setSelectedSauces((prev) =>
      prev.includes(sauce) ? prev.filter((s) => s !== sauce) : [...prev, sauce]
    );
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopName.trim()) {
      showToast('請先填寫薯條名稱或店家名稱');
      return;
    }
    if (!caption.trim()) {
      showToast('請簡單分享你的口感心得');
      return;
    }
    setPublished(true);
    createPost({
      shopName,
      caption,
      friesType: selectedType,
      sauces: selectedSauces,
      rating,
      imageUrl: photoUrl,
    });
    window.setTimeout(() => {
      setPublished(false);
      onPublished();
    }, 650);
  };

  return (
    <form
      onSubmit={handlePublish}
      className="max-w-5xl mx-auto px-4 lg:px-8 pt-4 lg:pt-7 pb-6 flex flex-col gap-6"
    >
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          分享你的薯條瞬間
        </h1>
        <p className="text-body-md text-light-on-surface-variant">
          選張誘人照片、標記種類與沾醬，快速發布給大家！
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Photo Upload & Preview Card */}
        <section className="lg:col-span-5 bg-light-surface-container-low rounded-xl border border-light-outline-variant p-4 flex flex-col gap-4">
          <div className="relative rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
            <FriesImage
              src={photoUrl}
              alt="預覽上傳的薯條照片"
              fallbackLabel="薯條照片預覽"
              className="w-full h-56 lg:h-64 object-cover"
            />
            <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-md shadow-sm">
              已選取照片
            </span>
          </div>

          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={handleFileChange}
          />
          <input
            ref={albumInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant hover:bg-light-surface-container-high transition-colors text-label-md cursor-pointer"
            >
              <Icon name="photo_camera" className="text-[18px]" />
              <span>拍攝薯條</span>
            </button>
            <button
              type="button"
              onClick={() => albumInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors text-label-md cursor-pointer"
            >
              <Icon name="photo_library" className="text-[18px]" />
              <span>從相簿選擇</span>
            </button>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <span className="text-label-sm text-light-on-surface-variant">
              或快速切換精選範例照片：
            </span>
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {UPLOAD_SAMPLE_PHOTOS.map((sample) => {
                const active = photoUrl === sample.url;
                return (
                  <button
                    key={sample.label}
                    type="button"
                    onClick={() => setPhotoUrl(sample.url)}
                    title={sample.label}
                    className={`w-14 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      active
                        ? 'border-light-primary scale-105'
                        : 'border-light-outline-variant opacity-80 hover:opacity-100'
                    }`}
                  >
                    <FriesImage
                      src={sample.url}
                      alt={sample.label}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right: Form Fields */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <section className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-label-lg text-light-on-surface">
                薯條名稱或店家名稱
              </span>
              <input
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                placeholder="例如：Golden Bite 經典細薯條"
                className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-label-lg text-light-on-surface">
                薯條心得與口感描述
              </span>
              <textarea
                rows={3}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="分享酥脆度、馬鈴薯香氣或排隊小撇步..."
                className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary resize-none"
              />
            </label>
          </section>

          {/* Fries Type Tags */}
          <section className="flex flex-col gap-2">
            <span className="text-label-lg text-light-on-surface">選擇薯條類型</span>
            <div className="flex flex-wrap gap-2">
              {UPLOAD_TYPES.map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedType(type)}
                    className={`px-4 py-2 min-h-[38px] rounded-full border text-label-md transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Sauce Selection */}
          <section className="flex flex-col gap-2">
            <span className="text-label-lg text-light-on-surface">
              搭配醬料（可複選）
            </span>
            <div className="flex flex-wrap gap-2">
              {SAUCE_OPTIONS.map((sauce) => {
                const active = selectedSauces.includes(sauce);
                return (
                  <button
                    key={sauce}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleSauce(sauce)}
                    className={`px-4 py-2 min-h-[38px] rounded-full border text-label-md transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    {sauce}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 1-5 Star Rating */}
          <section className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-4 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-label-lg text-light-on-surface">美味評分</span>
              <span className="text-label-md text-light-on-surface-variant tabular-nums">
                {RATING_LABELS[rating]}
              </span>
            </div>
            <div
              className="flex items-center gap-0.5 shrink-0"
              role="radiogroup"
              aria-label="薯條評分"
            >
              {[1, 2, 3, 4, 5].map((score) => (
                <button
                  key={score}
                  type="button"
                  role="radio"
                  aria-checked={rating === score}
                  aria-label={`${score} 顆星`}
                  onClick={() => setRating(score)}
                  className={`p-1 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full hover:bg-light-surface-container-low transition-transform active:scale-90 cursor-pointer ${
                    score <= rating
                      ? 'text-light-secondary'
                      : 'text-light-outline-variant'
                  }`}
                >
                  <Icon
                    name="star"
                    filled={score <= rating}
                    className="text-[28px]"
                  />
                </button>
              ))}
            </div>
          </section>

          {/* Publish Primary Button */}
          <button
            type="submit"
            disabled={published}
            className={`w-full inline-flex items-center justify-center gap-2 px-6 py-4 min-h-[52px] rounded-full text-light-on-primary shadow-md active:scale-[0.98] transition-all duration-150 cursor-pointer ${
              published
                ? 'bg-success'
                : 'bg-light-primary hover:bg-light-primary-container'
            }`}
          >
            <Icon name={published ? 'check_circle' : 'send'} className="text-[20px]" />
            <span className="text-label-lg">
              {published ? '已成功發布！' : '發布貼文'}
            </span>
          </button>
        </div>
      </div>
    </form>
  );
}
