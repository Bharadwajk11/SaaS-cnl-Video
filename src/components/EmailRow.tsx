import React from 'react';

interface EmailRowProps {
    sender: string;
    subject: string;
    snippet: string;
    time: string;
    unread: boolean;
    style?: React.CSSProperties;
}

export const EmailRow: React.FC<EmailRowProps> = ({ sender, subject, snippet, time, unread, style }) => {
    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0 16px',
                height: '40px',
                borderBottom: '1px solid #f1f3f4',
                backgroundColor: unread ? '#ffffff' : '#f2f6fc',
                color: unread ? '#202124' : '#5f6368',
                fontFamily: 'Roboto, Arial, sans-serif',
                fontSize: '14px',
                cursor: 'pointer',
                fontWeight: unread ? 'bold' : 'normal',
                ...style
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', minWidth: '60px', color: '#80868b' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '12px' }}>
                    <path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" />
                </svg>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
            </div>

            <div style={{ width: '168px', paddingRight: '16px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {sender}
            </div>

            <div style={{ flex: 1, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                <span style={{ marginRight: '6px' }}>{subject}</span>
                <span style={{ color: '#5f6368', fontWeight: 'normal' }}>- {snippet}</span>
            </div>

            <div style={{ minWidth: '60px', textAlign: 'right', fontSize: '12px', fontWeight: unread ? 'bold' : 'normal' }}>
                {time}
            </div>
        </div>
    );
};
