@echo off
echo ===================================================
echo      ALPHA AI - DATABASE PERMISSIONS FIX
echo ===================================================
echo.
echo Opening Supabase SQL Editor in your browser...
echo.
echo INSTRUCTIONS:
echo 1. The SQL Editor will open in your default browser
echo 2. Copy the SQL script from: supabase_rls_fix.sql
echo 3. Paste it into the SQL Editor
echo 4. Click "Run" to apply the fix
echo.
start https://supabase.com/dashboard/project/xmtszojxlomobclrniuk/sql/new
echo.
echo After running the SQL script:
echo - Delete operations will work
echo - Rename operations will work
echo.
pause
