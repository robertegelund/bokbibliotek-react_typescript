// "1 bok", "2 bøker": brukes både i statusmeldinger og i bibliotekknappen
export const countText = (n: number): string => `${n} ${n === 1 ? "bok" : "bøker"}`
