import React from "react";

import './styles/main.scss';
import { Search } from './components';

export const App: React.FC = () => {

    return (
        <div className="main">
            <h1>Get your weather in touch ✨</h1>
            <Search />
        </div>
    )
}
