import { JSX } from 'react/jsx-runtime';
import { ReactNode } from 'react';

export declare function AgentChatWidget(): JSX.Element;

export declare function AgentFloatingButton(): JSX.Element;

export declare function AgentraProvider({ children, organizationId }: Props): JSX.Element;

declare type Props = {
    children: ReactNode;
    organizationId: string;
};

export declare function useAgentra(): {
    organizationId: string;
    openChat: () => void;
};

export { }
