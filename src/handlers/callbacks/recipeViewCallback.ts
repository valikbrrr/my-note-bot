import { Context } from "../../types/context";

export async function viewRecipesCallback(ctx: Context) {
  if (!ctx.from || !ctx.callbackQuery) return;

  await ctx.editMessageText(
    "👀 Просмотр рецептов\n\nФункция в разработке...",
    {
      reply_markup: {
        inline_keyboard: [
          [{ text: "🔙 Назад к рецептам", callback_data: "recipes" }],
        ],
      },
    },
  );
}