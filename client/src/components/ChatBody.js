import React from 'react';
import { useNavigate } from "react-router-dom";
import styles from './ChatBody.module.css';

const ChatBody = ({ messages, typingStatus, lastMessageRef }) => {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  const handleLeaveChat = () => {
    localStorage.removeItem("username");
    navigate("/");
    window.location.reload();
  };

  const handleReportMessage = (id, messageText, username, time) => {
    fetch('http://localhost:4000/report', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id,
        text: messageText,
        name: username,
        time,
      }),
    })
    .then(response => response.json())
    .then(data => {
      console.log('Report sent successfully', data);
    })
    .catch((error) => {
      console.error('Error:', error);
    });
  };

  const formatTime = (time) => {
    const date = new Date(time);
    return `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
  };

  return (
    <>
      <header className={styles.chat__mainHeader}>
        <p>Hangout with Colleagues</p>
        <button className={styles.leaveChat__btn} onClick={handleLeaveChat}>LEAVE CHAT</button>
      </header>

      <div className={styles.message__container}>
        {messages.map(message => {
          const isSender = message.name === username;
          return (
            <div
              className={`${styles.message__chats} ${isSender ? styles.sender : styles.recipient}`}
              key={message.id}
            >
              <p className={isSender ? styles.sender__name : styles.recipient__name}>
                {isSender ? 'You' : message.name}
              </p>
              <div className={`${styles.message__box} ${isSender ? styles.message__sender : styles.message__recipient}`}>
                <p>{message.text}</p>
                <p className={styles.message__timestamp}>{formatTime(message.time)}</p>
                {!isSender && message.offensive && (
                  <button className={styles.report__btn} onClick={() => handleReportMessage(message.id, message.text, message.name, message.time)}>Report</button>
                )}
              </div>
            </div>
          );
        })}
        <div className={styles.message__status}>
          <p>{typingStatus}</p>
        </div>
        <div ref={lastMessageRef} />
      </div>
    </>
  );
};

export default ChatBody;
