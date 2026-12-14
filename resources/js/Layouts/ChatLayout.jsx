import TextInput from "@/Components/TextInput";
import { usePage } from "@inertiajs/react";
import { echo } from "@laravel/echo-react";
import { useEffect, useState } from "react";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import ConversationItem from "@/Components/App/ConversationItem";

const ChatLayout = ({ children }) => {
    const page = usePage();
    const conversations = page.props.conversations;
    const selectedConversation = page.props.selectedConversation;
    const [localConversations, setLocalConversations] = useState([]);
    const [sortedConversations, setSortedConversations] = useState([]);
    const [onlineUsers, setOnlineUsers] = useState({});

    const isUsersOnline = (userId) => onlineUsers[userId];

    const onSearch = (ev) => {
        const search = ev.target.value.toLowerCase();
        setLocalConversations(
            conversations.filter((conversation) => {
                return conversation.name.toLowerCase().includes(search);
            })
        );
    }

    useEffect(() => {
        setSortedConversations (
            localConversations.sort((a,b) => {
                if (a.blocked_at && b.blocked_at) {
                    return a.blocked_at > b.blocked_at ? 1 : -1;
                } else if (a.blocked_at) {
                    return 1;
                } else if (b.blocked_at) {
                    return -1;
                }
                if (a.last_message_date && b.last_message_date) {
                    return b.last_message_date.localeCompare(
                        a.last_message_date
                    );
                } else if (a.last_message_date) {
                    return -1;
                } else if (b.last_message_date) {
                    return 1;
                } else {
                    return 0;
                }
            })
        )
    }, [localConversations]);

    useEffect(() => {
        setLocalConversations(conversations);
    }, [conversations]);

    useEffect(() => {
        echo().join("online")
            .here((users) => {
                console.log("here", users);
                const onlineUsersObj = Object.fromEntries(users.map((user) => [user.id, user]));

                setOnlineUsers((prevOnlineUsers) => {
                    return { ... prevOnlineUsers, ...onlineUsersObj};
                });
            })
            .joining((user) => {
                console.log("joining", user);
                setOnlineUsers((prevOnlineUsers) => {
                    const updatedUsers = { ...prevOnlineUsers };
                    updatedUsers[user.id] = user;
                    return updatedUsers;
                });
            })
            .leaving((user) => {
                console.log("leaving", user);
                setOnlineUsers((prevOnlineUsers) => {
                    const updatedUsers = { ...prevOnlineUsers };
                    updatedUsers[user.id] = user;
                    return updatedUsers;
                });
            })
            .error((error) => {
                console.error("error", error);
            });
        return () => {
            echo().leave("online");
        };
    }, []);

    return (
        <>
           <div className="h-[calc(100vh-4rem)] w-full min-h-0 flex overflow-hidden">
                <div className={`transition-all w-full sm:w-[220px] md:w-[300px] min-h-0 bg-slate-800 flex flex-col overflow-hidden ${
                    selectedConversation ? "-ml-[100%] sm:ml-0" : ""
                }`}
                >
                    <div className="flex items-center justify-between py-2 px-3 text-xl font-medium text-gray-200">
                        My Conversation
                        <div className="tooltip tooltip-left" data-tip="Create new Group">
                            <button className="text-gray-400 hover:text-gray-200">
                                <PencilSquareIcon className="w-4 h-4 inline-block ml-2" />
                            </button>
                        </div>
                    </div>
                    <div className="p-3">
                        <TextInput onKeyUp = {onSearch} placeholder = "filter users and groups" className="w-full"/>
                    </div>
                    <div className="flex-1 min-h-0 overflow-y-scroll">
                        {
                            sortedConversations && sortedConversations.map ((conversation) => (
                                <ConversationItem key={`${
                                    conversation.is_group ? "group_" : "user_"
                                } ${conversation.id}`}
                                conversation = {conversation}
                                online = {!!isUsersOnline(conversation.id)}
                                selectedConversation = {selectedConversation} />
                            ))
                        }
                    </div>
                </div>
                <div className="flex-1 flex flex-col overflow-hidden">
                    {children}
                </div>
            </div> 
        </>
    );
};

export default ChatLayout;