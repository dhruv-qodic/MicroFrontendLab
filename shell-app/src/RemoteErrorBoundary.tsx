
import React from 'react';

type Props = {
    children: React.ReactNode;
};

type State = {
    hasError: boolean;
};

export default class RemoteErrorBoundary extends React.Component<
    Props,
    State
> {
    state: State = {
        hasError: false,
    };

    static getDerivedStateFromError(): State {
        return { hasError: true };
    }

    componentDidCatch(error: Error, info: React.ErrorInfo) {
        console.error('Failed to load remote application:', error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div>
                    <h2>Asset Application unavailable</h2>
                    <p>Please try again later.</p>
                </div>
            );
        }

        return this.props.children;
    }
}
