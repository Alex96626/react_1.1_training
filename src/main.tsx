import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { Button } from './Button/Button.tsx';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Button theme='light' type='primary' />
        <Button theme='light' type='secondary' />
        <Button theme='light' type='primary' hover />
        <Button theme='light' type='secondary' hover />
        <Button theme='light' type='primary' disabled />
        <Button theme='light' type='secondary' disabled />
    </StrictMode>
);
