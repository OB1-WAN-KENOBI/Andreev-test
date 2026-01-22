declare module 'feather-icons' {
  interface FeatherIcon {
    toSvg(options?: { width?: number; height?: number; [key: string]: unknown }): string;
  }

  interface FeatherIcons {
    [key: string]: FeatherIcon;
    share: FeatherIcon;
    edit: FeatherIcon;
    'trash-2': FeatherIcon;
    'more-vertical': FeatherIcon;
  }

  const feather: {
    icons: FeatherIcons;
  };

  export default feather;
}
