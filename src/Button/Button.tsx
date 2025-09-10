import type { FC } from 'react';
import { ButtonClass } from './Button.classname';
import './Button.css';
import type { ButtonProps } from './types';

const Button: FC<ButtonProps> = ({ theme, type, hover, disabled }) => {
    return (
        <>
            <button
                className={`button ${ButtonClass({
                    theme,
                    type,
                    hover,
                    disabled,
                })}`}
                disabled={disabled}
            >
                Hello
            </button>
        </>
    );
};

export { Button };
