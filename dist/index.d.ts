import { JSX } from 'react/jsx-runtime';
import { ReactNode } from 'react';

export declare function AgentChatWidget(): JSX.Element;

export declare function AgentFloatingButton(): JSX.Element;

export declare function AgentraProvider({ children, organizationId, className, theme, }: Props): JSX.Element;

declare type Props = {
    children: ReactNode;
    organizationId: string;
    /** Estilos do SDK só valem dentro deste wrapper (classe `agentra`). */
    className?: string;
    /** Tema do widget; `dark` aplica tokens escuros só na árvore do provider. */
    theme?: "light" | "dark";
};

export declare function useAgentra(): {
    organizationId: string;
    openChat: () => void;
};

export { }
