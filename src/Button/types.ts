type Theme = 'dark' | 'light';
type ButtonType = 'primary' | 'secondary';

type ButtonProps = {
    theme?: Theme;
    disabled?: boolean;
    type?: ButtonType;
    hover?: boolean;
};

export type { ButtonProps };
