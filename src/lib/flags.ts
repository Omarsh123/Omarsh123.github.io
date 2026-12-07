/**
 * Placeholder badges ("TODO", dashed marks) and unfilled fields show while you work
 * (`npm run dev`) and are hidden in the built site, so visitors never see them.
 * Override either way with PUBLIC_SHOW_TODOS=true or PUBLIC_SHOW_TODOS=false.
 * Hidden too: <mark class="todo"> text in markdown (a paragraph that is only a mark disappears).
 */
const flag = import.meta.env.PUBLIC_SHOW_TODOS;
export const showTodos = flag === undefined || flag === '' ? import.meta.env.DEV : flag !== 'false';
