@echo off
TITLE ALPHA AI - Complete API Configuration
COLOR 0A

echo ===================================================
echo   ALPHA AI - Multi-Provider API Configuration
echo ===================================================
echo.
echo Setting up direct API keys for each LLM provider...
echo.

echo [1/8] Logging in to Supabase...
call npx supabase login

echo.
echo [2/8] Setting Google Gemini API Key...
call npx supabase secrets set GEMINI_API_KEY=YOUR_GEMINI_KEY --project-ref xmtszojxlomobclrniuk

echo.
echo [3/8] Setting OpenAI API Key (for GPT models)...
call npx supabase secrets set OPENAI_API_KEY=YOUR_OPENAI_KEY --project-ref xmtszojxlomobclrniuk

echo.
echo [4/8] Setting Groq API Key (for Llama models)...
call npx supabase secrets set GROQ_API_KEY=YOUR_GROQ_KEY --project-ref xmtszojxlomobclrniuk

echo.
echo [5/8] Setting DeepSeek API Key...
call npx supabase secrets set DEEPSEEK_API_KEY=YOUR_DEEPSEEK_KEY --project-ref xmtszojxlomobclrniuk

echo.
echo [6/8] Setting OpenRouter Keys (for Claude, Mistral, Grok, Qwen, Yi, MiniMax)...
call npx supabase secrets set OPENROUTER_API_KEY=YOUR_OPENROUTER_KEY --project-ref xmtszojxlomobclrniuk
call npx supabase secrets set OPENROUTER_API_KEY_1=YOUR_OPENROUTER_KEY_1 --project-ref xmtszojxlomobclrniuk
call npx supabase secrets set OPENROUTER_API_KEY_2=YOUR_OPENROUTER_KEY_2 --project-ref xmtszojxlomobclrniuk
call npx supabase secrets set OPENROUTER_API_KEY_3=YOUR_OPENROUTER_KEY_3 --project-ref xmtszojxlomobclrniuk

echo.
echo [7/8] Deploying Edge Functions...
call npx supabase functions deploy app_845ce27aff_openrouter_proxy --project-ref xmtszojxlomobclrniuk
call npx supabase functions deploy app_845ce27aff_jarvis_query --project-ref xmtszojxlomobclrniuk

echo.
echo ===================================================
echo      All API Keys Configured Successfully!
echo ===================================================
echo.
echo Your app now uses DIRECT APIs for:
echo   - GPT models     -> OpenAI API
echo   - Gemini models  -> Google Gemini API
echo   - Llama models   -> Groq API (ultra-fast)
echo   - DeepSeek       -> DeepSeek API
echo.
echo OpenRouter (4 keys, load balanced) for:
echo   - Claude, Mistral, Grok, Qwen, Yi, MiniMax
echo.
echo Benefits:
echo   - Faster responses (direct APIs)
echo   - 4x OpenRouter free tier capacity
echo   - Better reliability
echo.
pause
