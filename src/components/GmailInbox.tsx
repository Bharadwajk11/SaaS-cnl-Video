import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { EmailRow } from './EmailRow';

const EMAILS = [
    { sender: 'Stripe', subject: 'Payment of $49.00 received from user@example.com', snippet: 'You just received a new payment. View invoice details...', time: '10:42 AM', unread: true },
    { sender: 'GitHub', subject: 'New alert: High severity vulnerability', snippet: 'A high severity vulnerability was found in your repository...', time: '10:30 AM', unread: true },
    { sender: 'Vercel', subject: 'Deployment successful for my-saas-app', snippet: 'Your recent commit to main has been deployed to production...', time: '9:15 AM', unread: false },
    { sender: 'Intercom', subject: 'New conversation from John Doe', snippet: 'Hey, I have a question about the Pro plan...', time: '8:45 AM', unread: true },
    { sender: 'Google Cloud', subject: 'Billing alert: Budget exceeded', snippet: 'Your billing account has exceeded the budget set for this month.', time: 'Yesterday', unread: false },
    { sender: 'AWS', subject: 'AWS budget exceeded', snippet: 'Your billing account has exceeded the budget set for this month.', time: 'Yesterday', unread: false },
    { sender: 'Sentry', subject: 'New issue: Expected 2 arguments, but got 1', snippet: 'An issue was recently created in your project...', time: 'Yesterday', unread: true },
    { sender: 'Slack', subject: 'New login from unknown device', snippet: 'We noticed a new login to your account from an unknown device...', time: 'Yesterday', unread: false },
    { sender: 'Notion', subject: 'Weekly digest: Your team\'s updates', snippet: 'Here is what happened in your workspace this week...', time: 'Yesterday', unread: false },
    { sender: 'Figma', subject: 'Jane commented on SaaS Dashboard', snippet: 'Can we make this button a bit larger?', time: 'Yesterday', unread: true },
];

export const GmailInbox: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // STAGGER DELAY: how many frames to wait before showing the next email
    const STAGGER_FRAMES = 15;

    return (
        <AbsoluteFill style={{ backgroundColor: '#ffffff', fontFamily: 'Roboto, Arial, sans-serif' }}>
            {/* Header mock */}
            <div style={{ height: '64px', borderBottom: '1px solid #e0e0e0', display: 'flex', alignItems: 'center', padding: '0 24px' }}>
                <div style={{ fontSize: '22px', color: '#5f6368', display: 'flex', alignItems: 'center' }}>
                    {/* Menu icon */}
                    <svg style={{ marginRight: '16px' }} focusable="false" viewBox="0 0 24 24" width="24" fill="#5f6368"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"></path></svg>
                    <Img src="https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_1x_r5.png" alt="Gmail" style={{ height: '40px' }} />
                </div>

                <div style={{ flex: 1, margin: '0 50px', backgroundColor: '#f1f3f4', height: '48px', borderRadius: '8px', display: 'flex', alignItems: 'center', padding: '0 16px' }}>
                    <svg focusable="false" height="24px" viewBox="0 0 24 24" width="24px" fill="#5f6368"><path d="M20.49,19l-5.73-5.73C15.53,12.2,16,10.91,16,9.5C16,5.91,13.09,3,9.5,3S3,5.91,3,9.5C3,13.09,5.91,16,9.5,16c1.41,0,2.7-0.47,3.77-1.24L19,20.49L20.49,19z M5,9.5C5,7.01,7.01,5,9.5,5S14,7.01,14,9.5S11.99,14,9.5,14S5,11.99,5,9.5z"></path></svg>
                    <span style={{ color: '#5f6368', marginLeft: '12px' }}>Search in emails</span>
                </div>

                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#1a73e8', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>U</div>
                </div>
            </div>

            <div style={{ display: 'flex', flex: 1 }}>
                {/* Sidebar mock */}
                <div style={{ width: '256px', padding: '16px 8px' }}>
                    <div style={{ backgroundColor: '#c2e7ff', padding: '0 24px', height: '32px', borderRadius: '0 16px 16px 0', display: 'flex', alignItems: 'center', fontWeight: 'bold', color: '#001d35', marginBottom: '16px' }}>
                        Inbox
                    </div>
                    <div style={{ padding: '0 24px', height: '32px', display: 'flex', alignItems: 'center', color: '#202124' }}>
                        Starred
                    </div>
                    <div style={{ padding: '0 24px', height: '32px', display: 'flex', alignItems: 'center', color: '#202124' }}>
                        Snoozed
                    </div>
                    <div style={{ padding: '0 24px', height: '32px', display: 'flex', alignItems: 'center', color: '#202124' }}>
                        Sent
                    </div>
                </div>

                {/* Main Content */}
                <div style={{ flex: 1, backgroundColor: '#ffffff', borderRadius: '16px 16px 0 0', marginTop: '16px', marginRight: '16px', border: '1px solid #e0e0e0', borderBottom: 'none', overflow: 'hidden' }}>

                    {/* Action bar */}
                    <div style={{ height: '48px', borderBottom: '1px solid #f1f3f4', display: 'flex', alignItems: 'center', padding: '0 16px', color: '#5f6368' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '16px' }}>
                            <path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" />
                        </svg>
                        <svg focusable="false" viewBox="0 0 24 24" fill="currentColor" width="20" height="20" style={{ marginRight: '16px' }}><path d="M13.63 11l2.97-2.97c0.39-0.39 0.39-1.02 0-1.41 -0.39-0.39-1.02-0.39-1.41 0L12 9.83l-3.2-3.2c-0.39-0.39-1.02-0.39-1.41 0 -0.39 0.39-0.39 1.02 0 1.41L10.37 11l-2.97 2.97c-0.39 0.39-0.39 1.02 0 1.41 0.39 0.39 1.02 0.39 1.41 0l3.2-3.19 3.19 3.19c0.39 0.39 1.02 0.39 1.41 0 0.39-0.39 0.39-1.02 0-1.41L13.63 11z"></path></svg>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {EMAILS.map((email, index) => {
                            // Calculate animation start frame for this row
                            const startFrame = index * STAGGER_FRAMES;

                            const progress = spring({
                                frame: frame - startFrame,
                                fps,
                                config: {
                                    damping: 12,
                                }
                            });

                            const translateY = interpolate(progress, [0, 1], [-20, 0]);
                            const opacity = progress;

                            // Do not render at all if it hasn't started yet to save performance/cleanliness
                            if (frame < startFrame) {
                                return null;
                            }

                            return (
                                <EmailRow
                                    key={index}
                                    sender={email.sender}
                                    subject={email.subject}
                                    snippet={email.snippet}
                                    time={email.time}
                                    unread={email.unread}
                                    style={{
                                        transform: `translateY(${translateY}px)`,
                                        opacity: opacity
                                    }}
                                />
                            );
                        })}
                    </div>

                </div>
            </div>
        </AbsoluteFill>
    );
};
