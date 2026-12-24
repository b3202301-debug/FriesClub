import React, { useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { FRIES_TYPES, IMAGES, PROFILE_EXTRA_POSTS, SAUCE_OPTIONS } from '../data/seed';
import { FriesImage } from '../components/FriesImage';
import { Icon } from '../components/Icon';
import { Modal } from '../components/Modal';

type ProfileTab = 'posts' | 'saved' | 'ratings';

export function ProfileScreen() {
  const { state, toggleShopSave, togglePostBookmark, updateProfile, showToast } = useApp();
  const [activeTab, setActiveTab] = useState<ProfileTab>('posts');
  const [editOpen, setEditOpen] = useState(false);

  const [draftName, setDraftName] = useState(state.profile.name);
  const [draftBio, setDraftBio] = useState(state.profile.bio);
  const [draftTypes, setDraftTypes] = useState<string[]>(state.profile.favoriteTypes);
  const [draftSauces, setDraftSauces] = useState<string[]>(state.profile.favoriteSauces);

  const avatarInputRef = useRef<HTMLInputElement | null>(null);

  const myPostsGrid = useMemo(() => {
    const userPosts = state.posts.filter((p) => p.authorId === 'mia');
    const mapped = userPosts.map((p) => ({
      id: p.id,
      shopShort: p.shopName.split(' ')[0] + (p.shopName.split(' ')[1] ? ` ${p.shopName.split(' ')[1]}` : ''),
      imageUrl: p.imageUrl,
      imageAlt: p.imageAlt,
      likes: p.likes,
    }));
    const featured = state.posts.find((p) => p.id === 'post-2');
    const friteCard = featured
      ? [
          {
            id: 'card-frite',
            shopShort: 'Frite House',
            imageUrl: IMAGES.truffleWaffle,
            imageAlt: 'Frite House 松露薯格',
            likes: featured.likes,
          },
        ]
      : [];
    return [...mapped, ...friteCard, ...PROFILE_EXTRA_POSTS];
  }, [state.posts]);

  const savedShops = useMemo(() => state.shops.filter((s) => s.savedByMe), [state.shops]);
  const savedPosts = useMemo(() => state.posts.filter((p) => p.bookmarkedByMe), [state.posts]);

  const totalPosts =
    state.profile.basePostsCount + state.posts.filter((p) => p.authorId === 'mia').length;
  const totalLikes =
    state.profile.baseLikesReceived +
    state.posts.filter((p) => p.authorId === 'mia').reduce((sum, p) => sum + p.likes, 0);
  const totalSaved = savedShops.length + savedPosts.length;

  const openEditModal = () => {
    setDraftName(state.profile.name);
    setDraftBio(state.profile.bio);
    setDraftTypes(state.profile.favoriteTypes);
    setDraftSauces(state.profile.favoriteSauces);
    setEditOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: draftName.trim() || state.profile.name,
      bio: draftBio.trim(),
      favoriteTypes: draftTypes,
      favoriteSauces: draftSauces,
    });
    setEditOpen(false);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('請選擇圖片檔案');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateProfile({ avatar: reader.result });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const toggleDraftItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-4 lg:pt-7 pb-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Profile Hero + Preferences */}
        <div className="lg:col-span-4 flex flex-col gap-5 lg:sticky lg:top-20">
          <section className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-4 lg:p-5 flex flex-col gap-4 shadow-sm">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                aria-label="更換個人頭像"
                className="relative w-20 h-20 rounded-full border-4 border-light-secondary-container bg-light-surface-container shrink-0 cursor-pointer group"
              >
                <FriesImage
                  src={state.profile.avatar}
                  alt={`${state.profile.name} 個人頭像`}
                  className="w-full h-full object-cover rounded-full"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center border-2 border-light-surface shadow-sm group-hover:scale-105 transition-transform"
                >
                  <Icon name="edit" className="text-[14px]" />
                </span>
              </button>
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />

              <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                <h1 className="font-headline text-headline-md text-light-on-surface truncate">
                  {state.profile.name}
                </h1>
                <span className="text-label-md text-light-on-surface-variant truncate">
                  {state.profile.handle}
                </span>
                <p className="text-body-md text-light-on-surface text-pretty mt-0.5">
                  {state.profile.bio}
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-light-outline-variant text-center">
              <div className="flex flex-col">
                <span className="font-title text-title-lg text-light-on-surface tabular-nums">
                  {totalPosts}
                </span>
                <span className="text-label-md text-light-on-surface-variant">發布照片</span>
              </div>
              <div className="flex flex-col">
                <span className="font-title text-title-lg text-light-primary tabular-nums">
                  {totalLikes.toLocaleString()}
                </span>
                <span className="text-label-md text-light-on-surface-variant">獲得按讚</span>
              </div>
              <div className="flex flex-col">
                <span className="font-title text-title-lg text-light-on-surface tabular-nums">
                  {totalSaved}
                </span>
                <span className="text-label-md text-light-on-surface-variant">收藏店家</span>
              </div>
            </div>

            <button
              type="button"
              onClick={openEditModal}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors text-label-md cursor-pointer"
            >
              <Icon name="tune" className="text-[18px]" />
              <span>編輯個人資料與偏好</span>
            </button>
          </section>

          {/* Favorite Fries & Sauce Preferences */}
          <section className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-4 lg:p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-light-on-surface">
                我的最愛薯條與沾醬
              </h2>
              <span className="text-label-md text-light-primary">已設定</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {state.profile.favoriteTypes.map((type) => (
                <span
                  key={type}
                  className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-md"
                >
                  {type}
                </span>
              ))}
              {state.profile.favoriteSauces.map((sauce) => (
                <span
                  key={sauce}
                  className="px-3 py-1 rounded-full bg-light-tertiary text-light-on-tertiary text-label-md"
                >
                  {sauce}
                </span>
              ))}
              {state.profile.favoriteTypes.length === 0 &&
                state.profile.favoriteSauces.length === 0 && (
                  <span className="text-body-md text-light-on-surface-variant">
                    尚未選擇偏好，點上方編輯設定吧！
                  </span>
                )}
            </div>
          </section>
        </div>

        {/* Right Column: Profile Content Tabs */}
        <section className="lg:col-span-8 flex flex-col gap-4">
          <div
            className="grid grid-cols-3 p-1 rounded-full bg-light-surface-container border border-light-outline-variant gap-1"
            role="tablist"
            aria-label="個人檔案內容"
          >
            {(
              [
                { id: 'posts', label: '我的貼文' },
                { id: 'saved', label: '我的收藏' },
                { id: 'ratings', label: '評分紀錄' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 min-h-[40px] rounded-full text-label-md transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : 'bg-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab 1: My Posts Grid */}
          {activeTab === 'posts' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {myPostsGrid.map((card) => (
                <article
                  key={card.id}
                  className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant overflow-hidden flex flex-col shadow-sm"
                >
                  <div className="w-full h-36 sm:h-40 overflow-hidden bg-light-surface-container-low">
                    <FriesImage
                      src={card.imageUrl}
                      alt={card.imageAlt}
                      fallbackLabel={card.shopShort}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-2.5 flex items-center justify-between gap-2">
                    <span className="text-label-md text-light-on-surface truncate">
                      {card.shopShort}
                    </span>
                    <span className="text-label-md text-light-primary tabular-nums shrink-0">
                      {card.likes} ♥
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Tab 2: Saved Shops & Posts */}
          {activeTab === 'saved' && (
            <div className="flex flex-col gap-3">
              {savedShops.length === 0 && savedPosts.length === 0 ? (
                <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-8 text-center text-body-md text-light-on-surface-variant">
                  尚未收藏任何店家或貼文，去「探索」逛逛吧！
                </div>
              ) : (
                <>
                  {savedShops.map((shop) => (
                    <div
                      key={shop.id}
                      className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-3 flex items-center gap-3 shadow-sm"
                    >
                      <FriesImage
                        src={shop.imageUrl}
                        alt={shop.name}
                        className="w-16 h-16 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                        <span className="font-title text-title-md text-light-on-surface truncate">
                          {shop.name}
                        </span>
                        <span className="text-label-md text-light-on-surface-variant tabular-nums">
                          {shop.category} · NT${shop.priceNTD}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleShopSave(shop.id)}
                        aria-label={`移除收藏 ${shop.name}`}
                        className="w-10 h-10 rounded-full flex items-center justify-center text-light-primary hover:bg-light-surface-container-low transition-colors cursor-pointer shrink-0"
                      >
                        <Icon name="bookmark" filled className="text-[20px]" />
                      </button>
                    </div>
                  ))}
                  {savedPosts.map((post) => (
                    <div
                      key={post.id}
                      className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-3 flex items-center gap-3 shadow-sm"
                    >
                      <FriesImage
                        src={post.imageUrl}
                        alt={post.imageAlt}
                        className="w-16 h-16 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                        <span className="font-title text-title-md text-light-on-surface truncate">
                          {post.shopName}
                        </span>
                        <span className="text-label-md text-light-on-surface-variant">
                          貼文 · {post.authorName}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => togglePostBookmark(post.id)}
                        aria-label={`取消收藏 ${post.shopName}`}
                        className="w-10 h-10 rounded-full flex items-center justify-center text-light-primary hover:bg-light-surface-container-low transition-colors cursor-pointer shrink-0"
                      >
                        <Icon name="bookmark" filled className="text-[20px]" />
                      </button>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}

          {/* Tab 3: Rating History */}
          {activeTab === 'ratings' && (
            <div className="flex flex-col gap-3">
              {state.ratingHistory.map((record) => (
                <div
                  key={record.id}
                  className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-4 flex items-center justify-between gap-3 shadow-sm"
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-title text-title-md text-light-on-surface truncate">
                      {record.title}
                    </span>
                    <span className="text-label-md text-light-on-surface-variant tabular-nums">
                      {record.date} · {record.sauceLabel}
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-md tabular-nums shrink-0">
                    {record.score.toFixed(1)} ★
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Edit Profile & Preferences Modal */}
      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="編輯個人資料與偏好"
      >
        <form onSubmit={handleSaveProfile} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-label-md text-light-on-surface">顯示名稱</span>
            <input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-label-md text-light-on-surface">個人簡介</span>
            <textarea
              rows={3}
              value={draftBio}
              onChange={(e) => setDraftBio(e.target.value)}
              className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary resize-none"
            />
          </label>

          <div className="flex flex-col gap-1.5">
            <span className="text-label-md text-light-on-surface">最愛薯條類型</span>
            <div className="flex flex-wrap gap-2">
              {FRIES_TYPES.map((type) => {
                const active = draftTypes.includes(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleDraftItem(draftTypes, setDraftTypes, type)}
                    className={`px-3 py-1.5 rounded-full text-label-md border cursor-pointer ${
                      active
                        ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-label-md text-light-on-surface">最愛沾醬</span>
            <div className="flex flex-wrap gap-2">
              {SAUCE_OPTIONS.map((sauce) => {
                const active = draftSauces.includes(sauce);
                return (
                  <button
                    key={sauce}
                    type="button"
                    onClick={() => toggleDraftItem(draftSauces, setDraftSauces, sauce)}
                    className={`px-3 py-1.5 rounded-full text-label-md border cursor-pointer ${
                      active
                        ? 'bg-light-tertiary text-light-on-tertiary border-light-tertiary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'
                    }`}
                  >
                    {sauce}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            儲存變更
          </button>
        </form>
      </Modal>
    </div>
  );
}
