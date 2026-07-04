# heroSecondary バリアントの追加

既存の src/components/ui/button.tsx の buttonVariants 内 variants.variant に、次の1行を追加する。

```ts
heroSecondary:
  "liquid-glass rounded-full text-foreground hover:bg-white/[0.06] transition-colors",
```

追加後の該当部分イメージ:

```ts
const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "...",
        // 他の既存バリアント
        heroSecondary:
          "liquid-glass rounded-full text-foreground hover:bg-white/[0.06] transition-colors",
      },
      // size 定義はそのまま
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);
```

備考: スペックで heroSecondary の見た目自体は未定義だったため、liquid-glass ベースの半透明ピル型として定義した。既存プロジェクトに定義済みなら、このパッチは不要。
