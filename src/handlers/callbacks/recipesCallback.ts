import { Context } from "../../types/context";

export async function recipesCallback(ctx: Context) {
  if (!ctx.from || !ctx.callbackQuery) return;

  await ctx.editMessageText(
    "🍳 Рецепты\n\nВыберите действие:",
    {
      reply_markup: {
        inline_keyboard: [
          [{ text: "👀 Просмотр рецептов", callback_data: "view_recipes" }],
          [{ text: "➕ Добавить рецепт", callback_data: "add_recipe" }],
          [{ text: "🔙 Назад", callback_data: "back_to_main" }],
        ],
      },
    },
  );
}
