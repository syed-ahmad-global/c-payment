import React from 'react';
import useSetTitle from '../../hooks/useSetTitle.js'; // Import the custom hook

const PageWithTitle = ({title, component: Component}) => {
    useSetTitle(title); // Set the title using the custom hook
    return <Component/>;
};

export default PageWithTitle;
