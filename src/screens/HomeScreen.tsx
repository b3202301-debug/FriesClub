import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import type { FriesPost, FriesShop, TabId } from '../types';
import { FriesImage } from '../components/FriesImage';
import { Icon } from '../components/Icon';
import { Modal } from '../components/Modal';

interface HomeScreenProps {
  onNavigate: (tab: TabId) => void;
  onSelectShop?: (shop: FriesShop) => void;
}

export function HomeScreen({ onNavigate, onSelectShop }: HomeScreenProps) {
  const {
    state,
    togglePostLike,
    togglePostBookmark,
    addPostComment,
    votePoll,
    showToast,
  } = useApp();

  const [sortMode, setSortMode] = useState<'hot' | 'latest'>('hot');
  const [commentPostId, setCommentPostId] = useState<string | null>(null);
  const [commentDraft, setCommentDraft] = useState('');

  const trendingShops = useMemo(() => state.shops.slice(0, 3), [state.shops]);

  const sortedPosts = useMemo(() => {
    const copy = [...state.posts];
    if (sortMode === 'hot') {
      return copy.sort((a, b) => b.likes - a.likes);
    }
    return copy.sort((a, b) => b.createdAt - a.createdAt);
  }, [state.posts, sortMode]);

  const activeCommentPost: FriesPost | undefined = commentPostId
    ? state.posts.find((p) => p.id === commentPostId)
    : undefined;

  const totalVotes = state.poll.ketchupVotes + state.poll.cheeseVotes;
  const ketchupPct = totalVotes > 0 ? Math.round((state.poll.ketchupVotes / totalVotes) * 100) : 50;
  const cheesePct = 100 - ketchupPct;

  const handleShare = async (post: FriesPost) => {
    const text = `推薦你在 FriesClub 看看 ${post.authorName} 分享的「${post.shopName}」(${post.rating.toFixed(1)} ★)：${post.caption}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
      showToast('已複製貼文分享內容！');
    } catch {
      showToast('已準備好分享內容');
    }
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCommentPost || !commentDraft.trim()) return;
    addPostComment(activeCommentPost.id, commentDraft);
    setCommentDraft('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-4 lg:pt-7 pb-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Main Column */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Cheerful Mascot Hero Strip */}
          <section className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-4 lg:p-5 flex items-center gap-4">
            <FriesImage
              src={IMAGES.mascot}
              alt="可愛薯條與番茄醬插畫"
              className="w-16 h-16 lg:w-20 lg:h-20 rounded-lg object-cover border border-light-outline-variant shrink-0 bg-light-surface-container-lowest"
            />
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              <h1 className="font-title text-title-lg lg:text-headline-md text-light-on-surface text-balance">
                今天吃薯條了嗎？
              </h1>
              <p className="text-body-md text-light-on-surface-variant text-pretty">
                拍下金黃酥脆瞬間，跟同好一起評分分享！
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('upload')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary/30 hover:bg-light-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Icon name="photo_camera" className="text-[18px]" />
              <span className="text-label-md">馬上分享</span>
            </button>
          </section>

          {/* Today's Trending Fries */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Icon name="local_fire_department" filled className="text-[20px] text-light-tertiary" />
                <h2 className="font-title text-title-lg text-light-on-surface">今日人氣推薦</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="inline-flex items-center gap-0.5 text-light-primary hover:text-light-primary-container transition-colors cursor-pointer min-h-[36px] px-1"
              >
                <span className="text-label-md">看全部</span>
                <Icon name="chevron_right" className="text-[18px]" />
              </button>
            </div>

            <div className="flex lg:grid lg:grid-cols-3 gap-3 overflow-x-auto lg:overflow-visible pb-1 no-scrollbar">
              {trendingShops.map((shop) => (
                <button
                  key={shop.id}
                  type="button"
                  onClick={() => (onSelectShop ? onSelectShop(shop) : onNavigate('explore'))}
                  className="w-44 lg:w-auto shrink-0 text-left bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-2 flex flex-col gap-2 shadow-sm hover:border-light-primary/40 hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
                >
                  <div className="relative w-full h-28 lg:h-32 overflow-hidden rounded-lg">
                    <FriesImage
                      src={shop.imageUrl}
                      alt={shop.shortName}
                      fallbackLabel={shop.shortName}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 px-2 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-md tabular-nums shadow-sm">
                      {shop.rating.toFixed(1)} ★
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 px-1 pb-1">
                    <span className="text-label-lg text-light-on-surface truncate">
                      {shop.shortName}
                    </span>
                    <span className="text-label-md text-light-on-surface-variant tabular-nums">
                      {shop.area} · {shop.recommendCount} 人推薦
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Feed Filter Toggle */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <div
                className="inline-flex p-1 rounded-full bg-light-surface-container border border-light-outline-variant gap-1"
                role="tablist"
                aria-label="動態排序"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={sortMode === 'hot'}
                  onClick={() => setSortMode('hot')}
                  className={`px-4 py-1.5 min-h-[36px] rounded-full text-label-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    sortMode === 'hot'
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : 'bg-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  熱門薯條
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={sortMode === 'latest'}
                  onClick={() => setSortMode('latest')}
                  className={`px-4 py-1.5 min-h-[36px] rounded-full text-label-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    sortMode === 'latest'
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : 'bg-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  最新分享
                </button>
              </div>
              <span className="text-label-md text-light-on-surface-variant tabular-nums">
                共 {sortedPosts.length} 則精選
              </span>
            </div>

            {/* Feed Cards */}
            <div className="flex flex-col gap-4">
              {sortedPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant shadow-sm p-4 flex flex-col gap-3"
                >
                  <header className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-light-secondary-container bg-light-surface-container shrink-0">
                        <FriesImage
                          src={post.authorAvatar}
                          alt={post.authorName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-title text-title-md text-light-on-surface truncate">
                          {post.authorName}
                        </span>
                        <span className="text-label-md text-light-on-surface-variant truncate">
                          {post.shopName} · {post.timeAgo}
                        </span>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-md tabular-nums shrink-0">
                      {post.rating.toFixed(1)} ★
                    </span>
                  </header>

                  <div className="w-full h-56 sm:h-72 overflow-hidden rounded-lg bg-light-surface-container-low">
                    <FriesImage
                      src={post.imageUrl}
                      alt={post.imageAlt}
                      fallbackLabel={post.shopName}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface text-label-md">
                      {post.friesType}
                    </span>
                    {post.sauces.map((sauce) => (
                      <span
                        key={sauce}
                        className="px-3 py-1 rounded-full bg-light-surface-container-low text-light-tertiary border border-light-outline-variant text-label-md"
                      >
                        搭配{sauce}
                      </span>
                    ))}
                  </div>

                  <p className="text-body-md text-light-on-surface text-pretty">
                    {post.caption}
                  </p>

                  <footer className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => togglePostLike(post.id)}
                        aria-label={post.likedByMe ? '取消按讚' : '按讚'}
                        className={`inline-flex items-center gap-1.5 min-h-[40px] px-1.5 -ml-1.5 rounded-full text-label-md transition-colors cursor-pointer ${
                          post.likedByMe
                            ? 'text-light-primary'
                            : 'text-light-on-surface-variant hover:text-light-primary'
                        }`}
                      >
                        <Icon name="favorite" filled={post.likedByMe} className="text-[20px]" />
                        <span className="tabular-nums">{post.likes}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCommentPostId(post.id)}
                        aria-label="查看與留言"
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-1.5 rounded-full text-light-on-surface-variant hover:text-light-primary text-label-md transition-colors cursor-pointer"
                      >
                        <Icon name="chat_bubble" className="text-[19px]" />
                        <span className="tabular-nums">{post.comments.length}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => togglePostBookmark(post.id)}
                        aria-label={post.bookmarkedByMe ? '取消收藏貼文' : '收藏貼文'}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                          post.bookmarkedByMe
                            ? 'text-light-primary bg-light-surface-container-low'
                            : 'text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low'
                        }`}
                      >
                        <Icon name="bookmark" filled={post.bookmarkedByMe} className="text-[20px]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleShare(post)}
                        aria-label="分享貼文"
                        className="w-10 h-10 rounded-full flex items-center justify-center text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low transition-colors cursor-pointer"
                      >
                        <Icon name="share" className="text-[20px]" />
                      </button>
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:col-span-4 flex-col gap-6 sticky top-20">
          {/* Quick Profile Summary */}
          <section className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-5 flex flex-col gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-light-secondary-container shrink-0">
                <FriesImage
                  src={state.profile.avatar}
                  alt={state.profile.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-title text-title-md text-light-on-surface truncate">
                  {state.profile.name}
                </div>
                <div className="text-label-md text-light-on-surface-variant truncate">
                  {state.profile.handle}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-light-outline-variant text-center">
              <div>
                <div className="font-title text-title-md text-light-on-surface tabular-nums">
                  {state.profile.basePostsCount + state.posts.filter((p) => p.authorId === 'mia').length}
                </div>
                <div className="text-label-sm text-light-on-surface-variant">貼文</div>
              </div>
              <div>
                <div className="font-title text-title-md text-light-primary tabular-nums">
                  {(
                    state.profile.baseLikesReceived +
                    state.posts
                      .filter((p) => p.authorId === 'mia')
                      .reduce((sum, p) => sum + p.likes, 0)
                  ).toLocaleString()}
                </div>
                <div className="text-label-sm text-light-on-surface-variant">按讚</div>
              </div>
              <div>
                <div className="font-title text-title-md text-light-on-surface tabular-nums">
                  {state.shops.filter((s) => s.savedByMe).length +
                    state.posts.filter((p) => p.bookmarkedByMe).length}
                </div>
                <div className="text-label-sm text-light-on-surface-variant">收藏</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="w-full py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-label-md text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              查看我的薯條檔案
            </button>
          </section>

          {/* Daily Poll Card */}
          <section className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-light-tertiary text-light-on-tertiary text-label-md">
                今日熱門投票
              </span>
              <span className="text-label-md text-light-on-surface-variant tabular-nums">
                {totalVotes} 人參與
              </span>
            </div>
            <h3 className="font-title text-title-md text-light-on-surface">
              {state.poll.question}
            </h3>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => votePoll('ketchup')}
                className={`relative overflow-hidden w-full rounded-lg border px-3.5 py-2.5 flex items-center justify-between transition-colors cursor-pointer ${
                  state.poll.myVote === 'ketchup'
                    ? 'border-light-primary bg-light-surface-container-lowest'
                    : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 bg-light-primary/10 transition-all duration-200"
                  style={{ width: `${ketchupPct}%` }}
                />
                <span className="relative text-label-md text-light-primary flex items-center gap-1.5">
                  經典番茄醬派
                  {state.poll.myVote === 'ketchup' && <Icon name="check_circle" filled className="text-[16px]" />}
                </span>
                <span className="relative text-label-md text-light-primary tabular-nums">
                  {ketchupPct}%
                </span>
              </button>
              <button
                type="button"
                onClick={() => votePoll('cheese')}
                className={`relative overflow-hidden w-full rounded-lg border px-3.5 py-2.5 flex items-center justify-between transition-colors cursor-pointer ${
                  state.poll.myVote === 'cheese'
                    ? 'border-light-secondary bg-light-surface-container-lowest'
                    : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 bg-light-secondary-container/35 transition-all duration-200"
                  style={{ width: `${cheesePct}%` }}
                />
                <span className="relative text-label-md text-light-secondary flex items-center gap-1.5">
                  濃郁起司醬派
                  {state.poll.myVote === 'cheese' && <Icon name="check_circle" filled className="text-[16px]" />}
                </span>
                <span className="relative text-label-md text-light-secondary tabular-nums">
                  {cheesePct}%
                </span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('community')}
              className="text-left text-label-md text-light-primary hover:underline pt-1 cursor-pointer"
            >
              前往交流討論區 →
            </button>
          </section>
        </aside>
      </div>

      {/* Comments Modal */}
      <Modal
        open={Boolean(activeCommentPost)}
        onClose={() => setCommentPostId(null)}
        title={activeCommentPost ? `${activeCommentPost.shopName} 的留言` : '留言'}
      >
        {activeCommentPost && (
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3 pb-3 border-b border-light-outline-variant">
              <FriesImage
                src={activeCommentPost.imageUrl}
                alt={activeCommentPost.imageAlt}
                className="w-16 h-16 rounded-lg object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="text-label-lg text-light-on-surface">
                  {activeCommentPost.authorName} · {activeCommentPost.rating.toFixed(1)} ★
                </div>
                <p className="text-body-md text-light-on-surface-variant mt-0.5 text-pretty">
                  {activeCommentPost.caption}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 min-h-[120px]">
              {activeCommentPost.comments.length === 0 ? (
                <p className="text-body-md text-light-on-surface-variant text-center py-6">
                  還沒有人留言，快來搶頭香！
                </p>
              ) : (
                activeCommentPost.comments.map((c) => (
                  <div key={c.id} className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-light-secondary-container shrink-0">
                      <FriesImage
                        src={c.authorAvatar}
                        alt={c.authorName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 bg-light-surface-container-low rounded-lg px-3 py-2 border border-light-outline-variant">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-label-md text-light-on-surface">{c.authorName}</span>
                        <span className="text-label-sm text-light-on-surface-variant">{c.timeAgo}</span>
                      </div>
                      <p className="text-body-md text-light-on-surface mt-0.5">{c.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleSubmitComment}
              className="flex items-center gap-2 pt-3 border-t border-light-outline-variant"
            >
              <input
                type="text"
                value={commentDraft}
                onChange={(e) => setCommentDraft(e.target.value)}
                placeholder="留言分享你的看法..."
                className="flex-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
              <button
                type="submit"
                disabled={!commentDraft.trim()}
                className="px-4 py-2.5 min-h-[42px] rounded-full bg-light-primary text-light-on-primary text-label-md disabled:opacity-40 hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
              >
                送出
              </button>
            </form>
          </div>
        )}
      </Modal>
    </div>
  );
}
