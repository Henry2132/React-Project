export default interface Token {
  name: string;
  symbol: string;
  decimals: string;
  supply: string;
  description: string;
  websiteUrl: string;
  telegramUrl: string;
  discordUrl: string;
  xUrl: string;
  image?:FileList
}
