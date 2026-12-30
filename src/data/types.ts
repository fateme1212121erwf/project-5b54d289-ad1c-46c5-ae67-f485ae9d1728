/** A piece of copy in both site languages. */
export type Text = { fa: string; en: string };
export type Lang = keyof Text;

export type Category = { id: string; name: Text };
