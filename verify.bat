@echo off
REM Vérificateur de projet ECOM Professional

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║        ECOM PROFESSIONAL - PROJECT VERIFICATION          ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

setlocal enabledelayedexpansion

set count=0
set errors=0

REM Check files
echo Checking project files...
echo.

for %%F in (
    "server.js"
    "package.json"
    ".env.example"
    "README.md"
    "QUICK_START.txt"
    "PROJECT_SUMMARY.txt"
    "API_TESTS.md"
    "DEPLOYMENT_CHECKLIST.txt"
    "INDEX.txt"
) do (
    if exist %%F (
        echo ✓ Found: %%F
        set /a count+=1
    ) else (
        echo ✗ Missing: %%F
        set /a errors+=1
    )
)

echo.
echo Checking directories...
echo.

for %%D in (
    "src"
    "src\controllers"
    "src\models"
    "src\routes"
    "src\middleware"
    "config"
    "database"
    "public"
    "public\css"
    "public\js"
    "public\images"
    "public\uploads"
    "views"
    "views\admin"
) do (
    if exist %%D (
        echo ✓ Found: %%D\
        set /a count+=1
    ) else (
        echo ✗ Missing: %%D\
        set /a errors+=1
    )
)

echo.
echo Checking key files...
echo.

set key_files=^
    server.js^
    package.json^
    config/app.js^
    config/database.js^
    database/init.js^
    src/controllers/AuthController.js^
    src/controllers/ProductController.js^
    src/models/User.js^
    src/models/Product.js^
    src/routes/authRoutes.js^
    src/routes/productRoutes.js^
    public/css/style.css^
    public/js/main.js^
    public/js/admin.js^
    views/layout.html^
    views/index.html^
    views/about.html^
    views/services.html^
    views/products.html^
    views/contact.html^
    views/admin/dashboard.html

for %%F in (%key_files%) do (
    if exist "%%F" (
        echo ✓ %%F
        set /a count+=1
    ) else (
        echo ✗ MISSING: %%F
        set /a errors+=1
    )
)

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║                    VERIFICATION SUMMARY                  ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
echo Files/Folders checked: %count%
echo Errors found: %errors%
echo.

if %errors% equ 0 (
    echo ✓ PROJECT STRUCTURE IS COMPLETE!
    echo.
    echo Next steps:
    echo   1. npm install
    echo   2. copy .env.example .env
    echo   3. npm run db:init
    echo   4. npm run dev
    echo.
) else (
    echo ✗ Some files or folders are missing!
    echo   Please check the errors above.
    echo.
)

pause
