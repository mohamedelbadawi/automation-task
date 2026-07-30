export function getRandomString(length: number) {
    return Math.random().toString(36).substring(2, length + 2);
}
export function getRandomNumber(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}