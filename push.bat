@echo off
echo.
echo ==============================================
echo Pushing portfolio changes to GitHub...
echo ==============================================
echo.

git add .
git commit -m "Update portfolio: adjust roadmap card spacing, enhance scroll smoothness, and style updates"
git push

echo.
echo ==============================================
echo Push completed successfully!
echo ==============================================
pause
