export const getFontfamily = ({
  width = '',
  weight = '',
  italic = false,
} = {}) => {
  let family = 'ZalandoSans';
  if (width) {
    family += '_' + width;
  }
  family += '-' + weight;
  if (italic) family += 'Italic';
  return family;
};
