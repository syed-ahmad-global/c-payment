import React from 'react';
import "./chatInterface.css"
import cPaymentLogo from "../../assets/images/icons/icon.png"

const ChatInterface = ({toggleChat}) => {
    return (
        <div className="chat-container" id="chatContainer">
            {/*Chat Header */}
            <div className="chat-header d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-2">
                    <img src={cPaymentLogo} alt="c-payment" draggable="false"/>
                    <div>
                        <h5>Customer Support</h5>
                        <p className="text-white mb-0">Online</p>
                    </div>
                </div>

                <button className="close-btn" id="closeChatButton" onClick={toggleChat}>
                    <i className="mdi mdi-minus align-middle text-white"></i>
                </button>
            </div>

            <div className="chat-messages">
                {/*Received Message */}
                <div className="chat-message">
                    <div className="message received">
                        Minimum text check, Hide check icon
                        <div className="small text-muted mt-1">7:20</div>
                    </div>
                </div>
                {/*Sent Message */}
                <div className="chat-message">
                    <div className="message sent">
                        Rapidly build stunning Web Apps with Frest 🚀<br/>
                        Developer friendly, Highly customizable & Carefully crafted HTML Admin Dashboard Template.
                        <div className="small text-light mt-1">7:20</div>
                    </div>
                </div>
                {/*Received Message */}
                <div className="chat-message">
                    <div className="message received">
                        Minimum text check, Hide check icon
                        <div className="small text-muted mt-1">7:20</div>
                    </div>
                </div>
                {/*Sent Message */}
                <div className="chat-message">
                    <div className="message sent">
                        Rapidly build stunning Web Apps with Frest 🚀<br/>
                        Developer friendly, Highly customizable & Carefully crafted HTML Admin Dashboard Template.
                        <div className="small text-light mt-1">7:20</div>
                    </div>
                </div>
            </div>

            {/*Chat Footer */}
            <div className="chat-footer d-flex align-items-center">
                <input type="text" className="form-control" placeholder="Type your message here..."/>
                <i className="mdi mdi-send"></i>
            </div>
        </div>
    );
};

export default ChatInterface;