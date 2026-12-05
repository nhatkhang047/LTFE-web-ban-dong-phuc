import type { ChatRole } from '@/types/chatbot';

type ChatMessageProps = {
    role: ChatRole;
    content: string;
    authorName?: string;
    timeText?: string;
};

export default function ChatMessage(props: ChatMessageProps) {
    let displayAuthor = props.role === 'assistant' ? 'VERDE' : 'Bạn';
    if (props.authorName) {
        displayAuthor = props.authorName;
    }

    return (
        <div className={'chatbot-message chatbot-message--' + props.role}>
            <span className="chatbot-message__author">
                {displayAuthor}
                {props.timeText ? ' · ' + props.timeText : ''}
            </span>
            <p className="chatbot-message__bubble">{props.content}</p>
        </div>
    );
}
