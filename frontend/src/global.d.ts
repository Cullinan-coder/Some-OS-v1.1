declare namespace JSX {
    interface IntrinsicElements {
        'webview': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & { src?: string; allowpopups?: string; nodeintegration?: string; preload?: string }, HTMLElement>;
    }
}
