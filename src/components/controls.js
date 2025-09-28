import { useState } from 'react';
import TextareaAutosize from 'react-textarea-autosize';
import './controls.css';

const Controls = ({ handleContentSubmit }) => {

    const [content , setContent] = useState("");

   const handleContentChange = (event) => {
        setContent(event.target.value);
    }

   const onSubmit = () => {
        if (typeof content !== 'string' || content.trim() === "") return;
        handleContentSubmit(content.trim());
        setContent("");
    }

    const handleEnterKey = (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            onSubmit();
        }
    } 
    return (
        <div className="controls-container">
            <div className="input-row">
                <TextareaAutosize value={content}
                minRows={1} maxRows={4}
                onChange={handleContentChange}
                onKeyUp={handleEnterKey}
                className="chat-textarea" placeholder='Type your message here...' rows={1} />
                <button className="send-btn" aria-label="Send" onClick={onSubmit}>
                    <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24" fill="currentColor">
                        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                    </svg>
                </button>
            </div>
        </div>
    )
}



export default Controls