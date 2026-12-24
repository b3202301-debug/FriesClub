import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_STATE } from '../data/seed';
import type { AppState, ForumThread, FriesPost, UserProfile } from '../types';

const STORAGE_KEY = 'friesclub_state_v1';

interface ToastMessage {
  id: number;
  text: string;
}

interface AppContextValue {
  state: AppState;
  toast: ToastMessage | null;
  showToast: (text: string) => void;
  togglePostLike: (postId: string) => void;
  togglePostBookmark: (postId: string) => void;
  addPostComment: (postId: string, text: string) => void;
  toggleShopSave: (shopId: string) => void;
  votePoll: (choice: 'ketchup' | 'cheese') => void;
  toggleThreadLike: (threadId: string) => void;
  addThreadReply: (threadId: string, text: string) => void;
  createThread: (title: string, body: string, tag: string) => void;
  createPost: (payload: {
    shopName: string;
    caption: string;
    friesType: string;
    sauces: string[];
    rating: number;
    imageUrl: string;
  }) => FriesPost;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      profile: {
        ...INITIAL_STATE.profile,
        ...(parsed.profile ?? {}),
      },
      poll: {
        ...INITIAL_STATE.poll,
        ...(parsed.poll ?? {}),
      },
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues for very large base64 images
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (text: string) => {
    setToast({ id: Date.now(), text });
  };

  const togglePostLike = (postId: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((post) => {
        if (post.id !== postId) return post;
        const nextLiked = !post.likedByMe;
        return {
          ...post,
          likedByMe: nextLiked,
          likes: nextLiked ? post.likes + 1 : Math.max(0, post.likes - 1),
        };
      }),
    }));
  };

  const togglePostBookmark = (postId: string) => {
    let added = false;
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((post) => {
        if (post.id !== postId) return post;
        added = !post.bookmarkedByMe;
        return { ...post, bookmarkedByMe: added };
      }),
    }));
    showToast(added ? '已收藏到我的薯條檔案' : '已取消收藏');
  };

  const addPostComment = (postId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((post) =>
        post.id !== postId
          ? post
          : {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: `c-${Date.now()}`,
                  authorName: prev.profile.name,
                  authorAvatar: prev.profile.avatar,
                  text: trimmed,
                  timeAgo: '剛剛',
                },
              ],
            }
      ),
    }));
    showToast('留言已送出！');
  };

  const toggleShopSave = (shopId: string) => {
    let saved = false;
    let shopName = '';
    setState((prev) => ({
      ...prev,
      shops: prev.shops.map((shop) => {
        if (shop.id !== shopId) return shop;
        saved = !shop.savedByMe;
        shopName = shop.shortName;
        return { ...shop, savedByMe: saved };
      }),
    }));
    showToast(saved ? `已收藏 ${shopName}` : `已移除 ${shopName}`);
  };

  const votePoll = (choice: 'ketchup' | 'cheese') => {
    setState((prev) => {
      const current = prev.poll.myVote;
      if (current === choice) return prev;
      let ketchupVotes = prev.poll.ketchupVotes;
      let cheeseVotes = prev.poll.cheeseVotes;
      if (current === 'ketchup') ketchupVotes -= 1;
      if (current === 'cheese') cheeseVotes -= 1;
      if (choice === 'ketchup') ketchupVotes += 1;
      if (choice === 'cheese') cheeseVotes += 1;
      return {
        ...prev,
        poll: {
          ...prev.poll,
          ketchupVotes,
          cheeseVotes,
          myVote: choice,
        },
      };
    });
    showToast(choice === 'ketchup' ? '已投票給經典番茄醬派！' : '已投票給濃郁起司醬派！');
  };

  const toggleThreadLike = (threadId: string) => {
    setState((prev) => ({
      ...prev,
      threads: prev.threads.map((thread) => {
        if (thread.id !== threadId) return thread;
        const nextLiked = !thread.likedByMe;
        return {
          ...thread,
          likedByMe: nextLiked,
          likes: nextLiked ? thread.likes + 1 : Math.max(0, thread.likes - 1),
        };
      }),
    }));
  };

  const addThreadReply = (threadId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      threads: prev.threads.map((thread) =>
        thread.id !== threadId
          ? thread
          : {
              ...thread,
              replies: [
                ...thread.replies,
                {
                  id: `r-${Date.now()}`,
                  authorName: prev.profile.name,
                  authorAvatar: prev.profile.avatar,
                  text: trimmed,
                  timeAgo: '剛剛',
                },
              ],
            }
      ),
    }));
    showToast('回覆已發布！');
  };

  const createThread = (title: string, body: string, tag: string) => {
    const newThread: ForumThread = {
      id: `thread-${Date.now()}`,
      authorName: state.profile.name,
      authorAvatar: state.profile.avatar,
      tag,
      title: title.trim(),
      body: body.trim(),
      likes: 1,
      likedByMe: true,
      replies: [],
      createdAt: Date.now(),
    };
    setState((prev) => ({
      ...prev,
      threads: [newThread, ...prev.threads],
    }));
    showToast('話題已成功發布！');
  };

  const createPost: AppContextValue['createPost'] = (payload) => {
    const now = new Date();
    const dateStr = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(
      now.getDate()
    ).padStart(2, '0')}`;
    const newPost: FriesPost = {
      id: `post-${Date.now()}`,
      authorId: 'mia',
      authorName: state.profile.name,
      authorHandle: state.profile.handle,
      authorAvatar: state.profile.avatar,
      shopName: payload.shopName.trim(),
      area: '台北',
      timeAgo: '剛剛',
      createdAt: Date.now(),
      rating: payload.rating,
      imageUrl: payload.imageUrl,
      imageAlt: payload.shopName,
      friesType: payload.friesType,
      sauces: payload.sauces,
      caption: payload.caption.trim(),
      likes: 1,
      likedByMe: true,
      bookmarkedByMe: false,
      comments: [],
    };
    setState((prev) => ({
      ...prev,
      posts: [newPost, ...prev.posts],
      ratingHistory: [
        {
          id: `rate-${Date.now()}`,
          title: payload.shopName.trim(),
          date: dateStr,
          sauceLabel: payload.sauces.length > 0 ? `搭配${payload.sauces.join('、')}` : '原味現炸',
          score: payload.rating,
        },
        ...prev.ratingHistory,
      ],
    }));
    showToast('已成功發布到薯條動態牆！');
    return newPost;
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...updates,
      },
    }));
    showToast('個人資料已儲存！');
  };

  return (
    <AppContext.Provider
      value={{
        state,
        toast,
        showToast,
        togglePostLike,
        togglePostBookmark,
        addPostComment,
        toggleShopSave,
        votePoll,
        toggleThreadLike,
        addThreadReply,
        createThread,
        createPost,
        updateProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
