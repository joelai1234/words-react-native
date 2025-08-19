# 單字卡練習應用程式 - 實作規劃文檔

## 專案概述
基於設計圖實作一個 React Native 單字卡練習應用程式，支援左右滑動切換單字卡，包含單字顯示、音標、例句、詞根解析等功能。

## UI 分析（基於 Screenshot.png）

### 頁面結構
1. **頂部導航欄**
   - 返回按鈕（左側）
   - 標題「單字卡練習」
   - 進度指示器「2 of 17」
   - 更多選項按鈕（右側三點）

2. **主要內容區**
   - 單字顯示區（solution）
   - 音標顯示（/səˋluʃən/）
   - 播放按鈕（美式/英式發音）
   - 詞性與解釋區塊
   - 例句區塊（中英對照）
   - 單字拆解按鈕
   - 詞根詞素表格

3. **底部導航**
   - 左箭頭（上一張）
   - 星號按鈕（收藏）
   - 右箭頭（下一張）

## 技術架構

### 使用技術棧
- **React Native** (Expo)
- **React Query** (@tanstack/react-query) - 狀態管理與 API 呼叫
- **react-native-gesture-handler** - 滑動手勢處理
- **@expo/vector-icons** - 圖標庫（星號、播放按鈕等）

### 資料夾結構
```
/components
  /WordCard
    - index.tsx          # 單字卡主組件
    - WordHeader.tsx     # 單字與音標顯示
    - AudioButtons.tsx   # 播放按鈕組
    - ExplanationBlock.tsx # 解釋區塊
    - SentenceBlock.tsx  # 例句區塊
    - WordRootsTable.tsx # 詞根表格
    - styles.ts          # 樣式檔案
  /Navigation
    - TopNavBar.tsx      # 頂部導航欄
    - BottomNavBar.tsx   # 底部導航欄
/screens
  - WordCardScreen.tsx   # 主畫面
/hooks
  - useWordCards.ts      # React Query hook
/services
  - api.ts              # API 服務（使用 mockData）
/types
  - word.types.ts       # TypeScript 型別定義
```

## 組件詳細規劃

### 1. WordCardScreen（主畫面）
```typescript
- 狀態管理：
  - currentIndex: 當前卡片索引
  - cards: 單字卡片資料陣列
- 功能：
  - 使用 React Query 獲取資料
  - 處理左右滑動切換
  - 管理卡片索引狀態
```

### 2. WordHeader 組件
```typescript
- Props:
  - word: string
  - phonetic: string
  - audioUrl: string
- 功能：
  - 顯示單字
  - 顯示音標
  - 美式/英式發音按鈕（可點擊但不實際播放）
```

### 3. ExplanationBlock 組件
```typescript
- Props:
  - wordType: string (詞性)
  - translation: string (中文解釋)
- 功能：
  - 顯示詞性標籤（深色背景）
  - 顯示中文翻譯
```

### 4. SentenceBlock 組件
```typescript
- Props:
  - sentences: Array<{en: string, zh: string}>
- 功能：
  - 顯示例句（黃色標籤）
  - 播放按鈕（每個句子）
  - 中英文對照顯示
```

### 5. WordRootsTable 組件
```typescript
- Props:
  - wordRoots: Array<{part: string, note: string}>
- 功能：
  - 可展開/收合的詞根解析
  - 表格形式顯示
  - 詞素與解析兩欄
```

### 6. Navigation 組件
```typescript
TopNavBar:
- 返回按鈕
- 標題與進度顯示
- 更多選項按鈕

BottomNavBar:
- 上一張按鈕（處理 currentIndex - 1）
- 收藏按鈕（星號，可點擊但不實際儲存）
- 下一張按鈕（處理 currentIndex + 1）
```

## React Query 設定

### 查詢設定
```typescript
// useWordCards.ts
import { useQuery } from '@tanstack/react-query';
import { mockData } from '@/data/mockData';

export const useWordCards = () => {
  return useQuery({
    queryKey: ['wordCards'],
    queryFn: async () => {
      // 模擬 API 延遲
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockData;
    },
    staleTime: 1000 * 60 * 5, // 5 分鐘
  });
};
```

## 滑動功能實作

### 手勢處理
```typescript
使用 react-native-gesture-handler 的 PanGestureHandler:
- 偵測左右滑動手勢
- 滑動距離超過閾值時切換卡片
- 支援動畫過渡效果

或使用 ScrollView/FlatList:
- horizontal={true}
- pagingEnabled={true}
- 監聽 onMomentumScrollEnd 更新索引
```

## 樣式設計要點

### 顏色配置
- 主色調：紅色 (#FF4444) - 頂部進度條
- 背景色：白色 (#FFFFFF)
- 文字色：黑色 (#000000)、灰色 (#666666)
- 標籤背景：深灰 (#333333)、黃色 (#FFB800)
- 按鈕色：藍色 (#4A90E2)

### 字型大小
- 單字：36px (大標題)
- 音標：18px
- 例句：16px
- 標籤：14px

### 間距與佈局
- 使用 Flexbox 佈局
- 卡片內邊距：16px
- 組件間距：12px
- 底部導航高度：60px

## 實作步驟

### Phase 1: 基礎設置
1. 安裝必要套件
2. 建立專案結構
3. 設定 TypeScript 型別

### Phase 2: 組件開發
1. 實作 WordHeader 組件
2. 實作 ExplanationBlock 組件
3. 實作 SentenceBlock 組件
4. 實作 WordRootsTable 組件
5. 實作導航組件

### Phase 3: 功能整合
1. 設定 React Query
2. 實作滑動功能
3. 整合所有組件到主畫面
4. 處理狀態管理

### Phase 4: 優化調整
1. 動畫效果優化
2. 樣式微調以符合設計稿
3. 效能優化
4. 測試與除錯

## 注意事項

1. **Mock Data 使用**
   - 暫時使用 mockData.js 的資料
   - 保持 API 呼叫結構，方便後續替換真實 API

2. **互動元素**
   - 播放按鈕和星號按鈕需要有點擊反饋（如透明度變化）
   - 雖不實際執行功能，但要保持良好的使用者體驗

3. **響應式設計**
   - 確保在不同螢幕尺寸下正常顯示
   - 文字大小和間距需要適當調整

4. **效能考量**
   - 使用 React.memo 優化組件重新渲染
   - 滑動時避免不必要的狀態更新

5. **可擴展性**
   - 組件設計要考慮未來功能擴展
   - 保持程式碼模組化和可維護性