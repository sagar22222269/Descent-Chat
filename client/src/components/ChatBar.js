import React, {useState, useEffect} from 'react'
import styles from './ChatBar.module.css';

const ChatBar = ({socket}) => {
    const [users, setUsers] = useState([])

    useEffect(()=> {
        socket.on("newUserResponse", data => setUsers(data))
    }, [socket, users])

  return (
    <div className={styles.chat__sidebar}>
        <h2>Decent Chat</h2>
        <div>
            <h4  className={styles.chat__header}>ACTIVE USERS</h4>
            <div className={styles.chat__users}>
                {users.map(user => <p key={user.socketID}>{user.userName}</p>)}
            </div>
        </div>
  </div>
  )
}

export default ChatBar