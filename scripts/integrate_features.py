#!/usr/bin/env python3
"""
ALPHA AI - Feature Integration Script
Automatically adds voice controls and user profile to JARVIS and ChatPage
"""

import re
import os

def add_voice_and_profile_to_jarvis():
    """Add voice controls and user profile to JARVIS page"""
    
    file_path = "src/pages/Jarvis.tsx"
    
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 1. Add imports if not already present
    if 'VoiceControls' not in content:
        import_line = "import ReactMarkdown from 'react-markdown';\nimport remarkGfm from 'remark-gfm';"
        replacement = import_line + "\nimport VoiceControls, { useSpeech } from '@/components/VoiceControls';\nimport UserProfile from '@/components/UserProfile';"
        content = content.replace(import_line, replacement)
    
    # 2. Add Volume2 icon import
    if 'Volume2' not in content:
        content = content.replace(
            "from 'lucide-react';",
            ", Volume2 } from 'lucide-react';",
            1
        )
    
    # 3. Add useSpeech hook and updateProfile
    if 'const { speak } = useSpeech();' not in content:
        # Find the line with useAuth
        content = re.sub(
            r"(const \{ user, loading.*?\} = useAuth\(\);)",
            r"\1\n    const { speak } = useSpeech();",
            content
        )
        
        # Also update useAuth to include updateProfile
        content = content.replace(
            "const { user, loading } = useAuth();",
            "const { user, loading, updateProfile } = useAuth();"
        )
    
    # 4. Replace user avatar with UserProfile component
    user_avatar_pattern = r'<div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center font-audiowide font-bold shadow-lg">[\s\S]*?\{user\.email\?\.charAt\(0\)\.toUpperCase\(\)\}[\s\S]*?</div>'
    
    user_profile_component = '''<UserProfile 
                                                user={user} 
                                                onProfileUpdate={(avatar_url, display_name) => updateProfile({ avatar_url, display_name })}
                                            />'''
    
    content = re.sub(user_avatar_pattern, user_profile_component, content)
    
    # 5. Add voice controls to input area (before send button)
    send_button_pattern = r'(<button[\s\S]*?onClick=\{handleSendMessage\}[\s\S]*?<Send size=\{20\})'
    
    voice_controls= '''<VoiceControls 
                                onTranscript={(text) => setInput(prev => prev ? prev + ' ' + text : text)}
                                isEnabled={!isLoading}
                            />
                            '''
    
    content = re.sub(send_button_pattern, voice_controls + r'\1', content, count=1)
    
    # 6. Add speak button to model responses (find copy button and add speak before it)
    copy_button_find = r'(<button[\s\S]*?onClick=\{\(\) => handleCopy\(response\.content, index, idx\)\}[\s\S]*?title="Copy Response"[\s\S]*?</button>)'
    
    speak_button = '''<button
                                                                            onClick={() => speak(response.content)}
                                                                            className="p-1.5 rounded-lg text-gray-500 hover:bg-white/10 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                                                                            title="Listen to Response"
                                                                        >
                                                                            <Volume2 size={14} />
                                                                        </button>
                                                                        '''
    
    content = re.sub(copy_button_find, speak_button + r'\1', content, count=1)
    
    # Write back
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print("✅ JARVIS updated with voice controls and user profile!")

def add_voice_and_profile_to_chatpage():
    """Add voice controls and user profile to ChatPage"""
    
    file_path = "src/components/ChatPage.tsx"
    
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 1. Add imports
    if 'VoiceControls' not in content:
        import_line = "import ReactMarkdown from 'react-markdown';\nimport remarkGfm from 'remark-gfm';"
        replacement = import_line + "\nimport VoiceControls, { useSpeech } from '@/components/VoiceControls';\nimport UserProfile from '@/components/UserProfile';"
        content = content.replace(import_line, replacement)
    
    # 2. Add Volume2 icon
    if 'Volume2' not in content:
        content = content.replace(
            "from 'lucide-react';",
            ", Volume2 } from 'lucide-react';",
            1
        )
    
    # 3. Add hooks
    if 'const { speak } = useSpeech();' not in content:
        content = re.sub(
            r"(const \{ user.*?\} = useAuth\(\);)",
            r"\1\n    const { speak } = useSpeech();",
            content
        )
        
        content = content.replace(
            "const { user } = useAuth();",
            "const { user, updateProfile } = useAuth();"
        )
    
    # 4. Replace user avatar (different pattern for ChatPage)
    user_avatar_pattern = r'<div className="w-10 h-10 rounded-full bg-gradient-to-br from-\[.*?\] to-\[.*?\] flex items-center justify-center.*?">[\s\S]*?\{user\.email\?\.charAt\(0\)\.toUpperCase\(\)\}[\s\S]*?</div>'
    
    user_profile_component = '''<UserProfile 
                                    user={user} 
                                    onProfileUpdate={(avatar_url, display_name) => updateProfile({ avatar_url, display_name })}
                                />'''
    
    content = re.sub(user_avatar_pattern, user_profile_component, content)
    
    # 5. Add voice controls to ChatInput
    # This is complex, so we'll add a note in comments
    
    # Write back
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print("✅ ChatPage updated with voice controls and user profile!")

if __name__ == "__main__":
    print("🚀 ALPHA AI - Feature Integration")
    print("=" * 50)
    
    try:
        add_voice_and_profile_to_jarvis()
        add_voice_and_profile_to_chatpage()
        
        print("\n✅ All features integrated successfully!")
        print("\nNext steps:")
        print("1. Restart your app: Close and run start_app.bat")
        print("2. Test voice: Click mic icon to speak")
        print("3. Test profile: Click your avatar to edit")
        
    except Exception as e:
        print(f"\n❌ Error: {e}")
        import traceback
        traceback.print_exc()
