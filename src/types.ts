export type TabId = 'home' | 'explore' | 'upload' | 'community' | 'profile';

export interface FriesPost {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  shopName: string;
  area: string;
  timeAgo: string;
  createdAt: number;
  rating: number;
  imageUrl: string;
  imageAlt: string;
  friesType: string;
  sauces: string[];
  caption: string;
  likes: number;
  likedByMe: boolean;
  bookmarkedByMe: boolean;
  comments: PostComment[];
}

export interface PostComment {
  id: string;
  authorName: string;
  authorAvatar: string;
  text: string;
  timeAgo: string;
}

export interface FriesShop {
  id: string;
  name: string;
  shortName: string;
  area: string;
  category: string;
  rating: number;
  reviewCount: number;
  recommendCount: number;
  priceNTD: number;
  imageUrl: string;
  imageAlt: string;
  description: string;
  signatureDish: string;
  sauces: string[];
  address: string;
  hours: string;
  savedByMe: boolean;
}

export interface ForumReply {
  id: string;
  authorName: string;
  authorAvatar: string;
  text: string;
  timeAgo: string;
}

export interface ForumThread {
  id: string;
  authorName: string;
  authorAvatar: string;
  tag: string;
  title: string;
  body: string;
  likes: number;
  likedByMe: boolean;
  replies: ForumReply[];
  createdAt: number;
}

export interface PollState {
  question: string;
  ketchupVotes: number;
  cheeseVotes: number;
  myVote: 'ketchup' | 'cheese' | null;
}

export interface RatingRecord {
  id: string;
  title: string;
  date: string;
  sauceLabel: string;
  score: number;
}

export interface UserProfile {
  name: string;
  handle: string;
  bio: string;
  avatar: string;
  favoriteTypes: string[];
  favoriteSauces: string[];
  basePostsCount: number;
  baseLikesReceived: number;
}

export interface AppState {
  posts: FriesPost[];
  shops: FriesShop[];
  threads: ForumThread[];
  poll: PollState;
  ratingHistory: RatingRecord[];
  profile: UserProfile;
}
