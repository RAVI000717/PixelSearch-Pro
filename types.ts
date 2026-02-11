
export interface UnsplashImage {
  id: string;
  urls: {
    regular: string;
    full: string;
    small: string;
    thumb: string;
  };
  alt_description: string;
  user: {
    name: string;
    username: string;
    profile_image: {
      small: string;
    };
  };
  links: {
    html: string;
    download: string;
    // Fix: Add missing download_location property for mandatory Unsplash API tracking
    download_location: string;
  };
  width: number;
  height: number;
  likes: number;
}

export enum Orientation {
  LANDSCAPE = 'landscape',
  PORTRAIT = 'portrait',
  SQUARISH = 'squarish',
  ANY = ''
}

export enum ColorFilter {
  BLACK_AND_WHITE = 'black_and_white',
  BLACK = 'black',
  WHITE = 'white',
  YELLOW = 'yellow',
  ORANGE = 'orange',
  RED = 'red',
  BLUE = 'blue',
  GREEN = 'green',
  PURPLE = 'purple',
  ANY = ''
}

export interface SearchParams {
  query: string;
  orientation: Orientation;
  color: ColorFilter;
  page: number;
}

export interface SearchHistory {
  query: string;
  timestamp: number;
}
