import React, {useState} from 'react';
import "./chatToggle.css"
import Logo from "../../assets/images/icons/icon.png"

import ChatInterface from "../../components/chatInterface/ChatInterface.jsx"


const ChatToggle = () => {
    const [isChatOpen, setIsChatOpen] = useState(false);
    const toggleChat = () => {
        setIsChatOpen(!isChatOpen);
    }
    return (
        <>
            {isChatOpen && <ChatInterface toggleChat={toggleChat}/>}
            <div className="chatToggler">
                <img className="chatToggler__logo" src={Logo} alt="ChatToggler" onClick={toggleChat} draggable="false"/>
            </div>
        </>
    );
};

export default ChatToggle;