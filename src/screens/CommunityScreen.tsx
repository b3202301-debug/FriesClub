import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { FORUM_TAGS } from '../data/seed';
import type { ForumThread } from '../types';
import { FriesImage } from '../components/FriesImage';
import { Icon } from '../components/Icon';
import { Modal } from '../components/Modal';

export function CommunityScreen() {
  const { state, votePoll, toggleThreadLike, addThreadReply, createThread, showToast } =
    useApp();

  const [selectedTag, setSelectedTag] = useState('全部話題');
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');

  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newTag, setNewTag] = useState('#薯條推薦');

  const totalVotes = state.poll.ketchupVotes + state.poll.cheeseVotes;
  const ketchupPct =
    totalVotes > 0 ? Math.round((state.poll.ketchupVotes / totalVotes) * 100) : 50;
  const cheesePct = 100 - ketchupPct;

  const filteredThreads = useMemo(() => {
    if (selectedTag === '全部話題') return state.threads;
    return state.threads.filter((t) => t.tag === selectedTag);
  }, [state.threads, selectedTag]);

  const activeThread: ForumThread | undefined = activeThreadId
    ? state.threads.find((t) => t.id === activeThreadId)
    : undefined;

  const handleSubmitReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || !replyDraft.trim()) return;
    addThreadReply(activeThread.id, replyDraft);
    setReplyDraft('');
  };

  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) {
      showToast('請輸入話題標題與內容');
      return;
    }
    createThread(newTitle, newBody, newTag);
    setNewTitle('');
    setNewBody('');
    setCreateOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-4 lg:pt-7 pb-6 flex flex-col gap-6">
      {/* Forum Hero + Start Topic CTA */}
      <section className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1 min-w-0">
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            薯條交流討論區
          </h1>
          <p className="text-body-md text-light-on-surface-variant">
            跟同好聊聊最愛的沾醬與口感！
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary shadow-sm hover:bg-light-surface-container-high transition-colors cursor-pointer whitespace-nowrap"
        >
          <Icon name="edit_note" className="text-[20px]" />
          <span className="text-label-md">發起話題</span>
        </button>
      </section>

      {/* Topic Tags */}
      <section className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {FORUM_TAGS.map((tag) => {
          const active = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedTag(tag)}
              className={`shrink-0 px-4 py-2 min-h-[38px] rounded-full text-label-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Poll (moves to sticky right column on desktop) */}
        <section className="lg:col-span-4 lg:order-2 lg:sticky lg:top-20 bg-light-surface-container-low rounded-xl border border-light-outline-variant p-4 lg:p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-light-tertiary text-light-on-tertiary text-label-md">
              今日熱門投票
            </span>
            <span className="text-label-md text-light-on-surface-variant tabular-nums">
              {totalVotes} 人參與
            </span>
          </div>
          <h2 className="font-title text-title-lg text-light-on-surface">
            {state.poll.question}
          </h2>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => votePoll('ketchup')}
              className={`relative overflow-hidden w-full rounded-lg border px-4 py-3 flex items-center justify-between transition-colors cursor-pointer ${
                state.poll.myVote === 'ketchup'
                  ? 'border-light-primary bg-light-surface-container-lowest'
                  : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container'
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 bg-light-primary/10 transition-all duration-300"
                style={{ width: `${ketchupPct}%` }}
              />
              <span className="relative text-label-lg text-light-primary flex items-center gap-1.5">
                經典番茄醬派
                {state.poll.myVote === 'ketchup' && (
                  <Icon name="check_circle" filled className="text-[18px]" />
                )}
              </span>
              <span className="relative text-label-lg text-light-primary tabular-nums">
                {ketchupPct}%
              </span>
            </button>

            <button
              type="button"
              onClick={() => votePoll('cheese')}
              className={`relative overflow-hidden w-full rounded-lg border px-4 py-3 flex items-center justify-between transition-colors cursor-pointer ${
                state.poll.myVote === 'cheese'
                  ? 'border-light-secondary bg-light-surface-container-lowest'
                  : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container'
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 bg-light-secondary-container/35 transition-all duration-300"
                style={{ width: `${cheesePct}%` }}
              />
              <span className="relative text-label-lg text-light-secondary flex items-center gap-1.5">
                濃郁起司醬派
                {state.poll.myVote === 'cheese' && (
                  <Icon name="check_circle" filled className="text-[18px]" />
                )}
              </span>
              <span className="relative text-label-lg text-light-secondary tabular-nums">
                {cheesePct}%
              </span>
            </button>
          </div>
          <p className="text-label-sm text-light-on-surface-variant pt-1">
            {state.poll.myVote
              ? '感謝投票！點擊另一派可隨時改票。'
              : '點選你支持的沾醬派系立即參與統計。'}
          </p>
        </section>

        {/* Hot Discussion Threads */}
        <section className="lg:col-span-8 lg:order-1 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-lg text-light-on-surface">熱門討論串</h2>
            <span className="text-label-md text-light-on-surface-variant tabular-nums">
              {filteredThreads.length} 則話題
            </span>
          </div>

          {filteredThreads.length === 0 ? (
            <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-8 text-center flex flex-col items-center gap-3">
              <p className="text-body-lg text-light-on-surface">
                這個分類還沒有話題，快來發起第一篇吧！
              </p>
              <button
                type="button"
                onClick={() => {
                  setNewTag(selectedTag === '全部話題' ? '#薯條推薦' : selectedTag);
                  setCreateOpen(true);
                }}
                className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary text-label-md cursor-pointer"
              >
                發起話題
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filteredThreads.map((thread) => (
                <article
                  key={thread.id}
                  className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-4 flex flex-col gap-3 shadow-sm hover:border-light-primary/35 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-8 h-8 rounded-full overflow-hidden border border-light-secondary-container shrink-0">
                        <FriesImage
                          src={thread.authorAvatar}
                          alt={thread.authorName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-label-lg text-light-on-surface truncate">
                        {thread.authorName}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-light-surface-container text-light-tertiary text-label-md shrink-0">
                      {thread.tag}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveThreadId(thread.id)}
                    className="text-left flex flex-col gap-1.5 cursor-pointer"
                  >
                    <h3 className="font-title text-title-lg text-light-on-surface hover:text-light-primary transition-colors">
                      {thread.title}
                    </h3>
                    <p className="text-body-md text-light-on-surface-variant text-pretty">
                      {thread.body}
                    </p>
                  </button>

                  <footer className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => toggleThreadLike(thread.id)}
                        className={`inline-flex items-center gap-1 min-h-[38px] px-1.5 -ml-1.5 rounded-full text-label-md transition-colors cursor-pointer ${
                          thread.likedByMe
                            ? 'text-light-primary'
                            : 'text-light-on-surface-variant hover:text-light-primary'
                        }`}
                      >
                        <Icon name="favorite" filled={thread.likedByMe} className="text-[18px]" />
                        <span className="tabular-nums">{thread.likes}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveThreadId(thread.id)}
                        className="inline-flex items-center gap-1 min-h-[38px] text-light-on-surface-variant hover:text-light-primary text-label-md transition-colors cursor-pointer"
                      >
                        <Icon name="chat_bubble" className="text-[18px]" />
                        <span className="tabular-nums">{thread.replies.length} 則回覆</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveThreadId(thread.id)}
                      className="text-label-md text-light-primary hover:underline min-h-[38px] px-1 cursor-pointer"
                    >
                      加入討論
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Thread Detail / Reply Modal */}
      <Modal
        open={Boolean(activeThread)}
        onClose={() => setActiveThreadId(null)}
        title={activeThread?.tag ?? '討論串'}
      >
        {activeThread && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 pb-3 border-b border-light-outline-variant">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-light-secondary-container shrink-0">
                  <FriesImage
                    src={activeThread.authorAvatar}
                    alt={activeThread.authorName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-label-lg text-light-on-surface">
                  {activeThread.authorName}
                </span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface">
                {activeThread.title}
              </h3>
              <p className="text-body-md text-light-on-surface-variant text-pretty">
                {activeThread.body}
              </p>
            </div>

            <div className="flex flex-col gap-3 min-h-[120px]">
              {activeThread.replies.length === 0 ? (
                <p className="text-body-md text-light-on-surface-variant text-center py-6">
                  還沒有人回覆，快來分享你的想法！
                </p>
              ) : (
                activeThread.replies.map((reply) => (
                  <div key={reply.id} className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-light-secondary-container shrink-0">
                      <FriesImage
                        src={reply.authorAvatar}
                        alt={reply.authorName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 bg-light-surface-container-low rounded-lg px-3 py-2 border border-light-outline-variant">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-label-md text-light-on-surface">
                          {reply.authorName}
                        </span>
                        <span className="text-label-sm text-light-on-surface-variant">
                          {reply.timeAgo}
                        </span>
                      </div>
                      <p className="text-body-md text-light-on-surface mt-0.5">{reply.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleSubmitReply}
              className="flex items-center gap-2 pt-3 border-t border-light-outline-variant"
            >
              <input
                type="text"
                value={replyDraft}
                onChange={(e) => setReplyDraft(e.target.value)}
                placeholder="輸入你的回覆..."
                className="flex-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
              <button
                type="submit"
                disabled={!replyDraft.trim()}
                className="px-4 py-2.5 min-h-[42px] rounded-full bg-light-primary text-light-on-primary text-label-md disabled:opacity-40 hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
              >
                回覆
              </button>
            </form>
          </div>
        )}
      </Modal>

      {/* Create New Topic Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="發起新話題"
      >
        <form onSubmit={handleCreateThread} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="text-label-md text-light-on-surface">話題分類</span>
            <div className="flex flex-wrap gap-2">
              {FORUM_TAGS.filter((t) => t !== '全部話題').map((tag) => {
                const active = newTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setNewTag(tag)}
                    className={`px-3 py-1.5 rounded-full text-label-md border cursor-pointer ${
                      active
                        ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-label-md text-light-on-surface">話題標題</span>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="例如：大家吃薯條會加胡椒粉嗎？"
              className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-label-md text-light-on-surface">內容說明</span>
            <textarea
              rows={4}
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              placeholder="分享你的問題、評比或心得..."
              className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary resize-none"
            />
          </label>

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            發布話題
          </button>
        </form>
      </Modal>
    </div>
  );
}
