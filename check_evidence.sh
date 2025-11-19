#!/bin/bash

echo "🔍 EVIDENCE CHECKER - CzechFabric vs EduScale"
echo "════════════════════════════════════════════════════════════"
echo ""

echo "1️⃣ CHECKING FILE CREATION DATES"
echo "────────────────────────────────────────────────────────────"
echo ""

echo "📁 CzechFabric Files (Home components):"
echo "   (If all same date = copy-paste)"
find src/frontend/src/components/Home -type f -name "*.tsx" -exec stat -f "%Sm %N" -t "%Y-%m-%d %H:%M" {} \; 2>/dev/null | sort | head -10

echo ""
echo "📁 EduScale Files (Pages):"
echo "   (Compare dates with CzechFabric)"
find src/frontend/src/pages -type f -name "*.tsx" -exec stat -f "%Sm %N" -t "%Y-%m-%d %H:%M" {} \; 2>/dev/null | sort

echo ""
echo "2️⃣ CHECKING ROUTING (SUSPICIOUS)"
echo "────────────────────────────────────────────────────────────"
echo ""

echo "Current root route redirects to:"
grep -A 2 "redirect" src/frontend/src/routes/index.tsx 2>/dev/null | head -5

echo ""
echo "EduScale routes available:"
ls -1 src/frontend/src/routes/*.tsx 2>/dev/null | grep -E "(overview|analytics|compare)" | sed 's/.*\//   ✅ /'

echo ""
echo "3️⃣ CHECKING DEPENDENCIES"
echo "────────────────────────────────────────────────────────────"
echo ""

echo "CzechFabric SDK in backend:"
grep -i "czechfabric\|czfb" src/backend/pyproject.toml 2>/dev/null | sed 's/^/   /'

echo ""
echo "Is CzechFabric SDK actually imported/used?"
IMPORT_COUNT=$(grep -r "import.*czechfabric\|from.*czechfabric\|import.*czfb\|from.*czfb" src/backend --include="*.py" 2>/dev/null | wc -l | tr -d ' ')
if [ "$IMPORT_COUNT" -eq "0" ]; then
    echo "   ❌ NOT USED - Suspicious! Dependency exists but not imported"
else
    echo "   ✅ Used $IMPORT_COUNT times"
fi

echo ""
echo "4️⃣ CHECKING BRANDING"
echo "────────────────────────────────────────────────────────────"
echo ""

echo "HTML Title:"
grep -i "title" src/frontend/index.html 2>/dev/null | head -1 | sed 's/^/   /'

echo ""
echo "CzechFabric references in frontend:"
CZECH_COUNT=$(grep -r "CzechFabric\|czechfabric" src/frontend --include="*.tsx" --include="*.ts" --include="*.html" 2>/dev/null | wc -l | tr -d ' ')
echo "   Found: $CZECH_COUNT references"

echo ""
echo "EduScale references in frontend:"
EDU_COUNT=$(grep -r "EduScale\|eduscale\|Schoolinsights" src/frontend --include="*.tsx" --include="*.ts" --include="*.html" 2>/dev/null | wc -l | tr -d ' ')
echo "   Found: $EDU_COUNT references"

echo ""
echo "5️⃣ SUMMARY"
echo "────────────────────────────────────────────────────────────"
echo ""

if [ "$CZECH_COUNT" -gt "$EDU_COUNT" ]; then
    echo "⚠️  WARNING: More CzechFabric references ($CZECH_COUNT) than EduScale ($EDU_COUNT)"
    echo "   This suggests CzechFabric code dominates"
else
    echo "✅ EduScale references ($EDU_COUNT) outnumber CzechFabric ($CZECH_COUNT)"
fi

echo ""
echo "════════════════════════════════════════════════════════════"
echo "📋 See INVESTIGATION_REPORT.md for detailed analysis"
echo "════════════════════════════════════════════════════════════"

