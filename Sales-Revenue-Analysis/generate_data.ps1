# ============================================================
# Sales & Revenue Analysis — Sample Data Generator
# Generates: Sales_Data.csv + js/sales_data.js
# Dataset: 500 orders, Jan 2024 – Dec 2024 (Sample Data)
# ============================================================

$workDir = "c:\Users\darsh\OneDrive\Desktop\Sales-Revenue-Analysis"

# Ensure sub-directories exist
@("$workDir\js","$workDir\css") | ForEach-Object {
    if (-not (Test-Path $_)) { New-Item -ItemType Directory -Path $_ | Out-Null }
}

$random = New-Object System.Random(2024)

# ── Products with price ranges ──────────────────────────────
$products = @(
    # Electronics
    @{p="Laptop";c="Electronics";lo=599.99;hi=1499.99},
    @{p="Smartphone";c="Electronics";lo=299.99;hi=999.99},
    @{p="Tablet";c="Electronics";lo=199.99;hi=799.99},
    @{p="Headphones";c="Electronics";lo=49.99;hi=299.99},
    @{p="Smart Watch";c="Electronics";lo=149.99;hi=499.99},
    @{p="Monitor";c="Electronics";lo=199.99;hi=699.99},
    @{p="Keyboard";c="Electronics";lo=29.99;hi=149.99},
    @{p="Mouse";c="Electronics";lo=19.99;hi=99.99},
    @{p="Webcam";c="Electronics";lo=29.99;hi=199.99},
    @{p="USB Hub";c="Electronics";lo=19.99;hi=79.99},
    # Clothing
    @{p="T-Shirt";c="Clothing";lo=14.99;hi=49.99},
    @{p="Jeans";c="Clothing";lo=29.99;hi=99.99},
    @{p="Jacket";c="Clothing";lo=79.99;hi=299.99},
    @{p="Dress";c="Clothing";lo=39.99;hi=199.99},
    @{p="Sneakers";c="Clothing";lo=49.99;hi=199.99},
    @{p="Hoodie";c="Clothing";lo=39.99;hi=149.99},
    @{p="Polo Shirt";c="Clothing";lo=24.99;hi=79.99},
    @{p="Shorts";c="Clothing";lo=19.99;hi=69.99},
    @{p="Socks";c="Clothing";lo=4.99;hi=19.99},
    @{p="Cap";c="Clothing";lo=14.99;hi=49.99},
    # Home & Garden
    @{p="Sofa";c="Home & Garden";lo=499.99;hi=1999.99},
    @{p="Coffee Table";c="Home & Garden";lo=99.99;hi=499.99},
    @{p="Plant Pot";c="Home & Garden";lo=14.99;hi=79.99},
    @{p="Desk Lamp";c="Home & Garden";lo=29.99;hi=149.99},
    @{p="Curtains";c="Home & Garden";lo=39.99;hi=199.99},
    @{p="Pillow Set";c="Home & Garden";lo=29.99;hi=99.99},
    @{p="Wall Art";c="Home & Garden";lo=19.99;hi=199.99},
    @{p="Vase";c="Home & Garden";lo=14.99;hi=99.99},
    @{p="Blanket";c="Home & Garden";lo=29.99;hi=149.99},
    @{p="Candle Set";c="Home & Garden";lo=14.99;hi=59.99},
    # Sports
    @{p="Running Shoes";c="Sports";lo=59.99;hi=199.99},
    @{p="Yoga Mat";c="Sports";lo=19.99;hi=79.99},
    @{p="Dumbbell Set";c="Sports";lo=39.99;hi=199.99},
    @{p="Jump Rope";c="Sports";lo=9.99;hi=39.99},
    @{p="Water Bottle";c="Sports";lo=14.99;hi=59.99},
    @{p="Gym Bag";c="Sports";lo=29.99;hi=99.99},
    @{p="Tennis Racket";c="Sports";lo=49.99;hi=299.99},
    @{p="Basketball";c="Sports";lo=24.99;hi=99.99},
    @{p="Football";c="Sports";lo=19.99;hi=79.99},
    @{p="Cycling Helmet";c="Sports";lo=49.99;hi=299.99},
    # Books
    @{p="Python Programming";c="Books";lo=19.99;hi=59.99},
    @{p="Data Science Handbook";c="Books";lo=24.99;hi=69.99},
    @{p="Machine Learning Guide";c="Books";lo=24.99;hi=69.99},
    @{p="Business Analytics";c="Books";lo=19.99;hi=59.99},
    @{p="Marketing Strategy";c="Books";lo=19.99;hi=54.99},
    @{p="Leadership Essentials";c="Books";lo=14.99;hi=49.99},
    @{p="Finance Fundamentals";c="Books";lo=19.99;hi=59.99},
    @{p="UI/UX Design";c="Books";lo=24.99;hi=69.99},
    @{p="Cloud Computing";c="Books";lo=24.99;hi=64.99},
    @{p="Project Management";c="Books";lo=19.99;hi=54.99}
)

# ── Regions & Countries ─────────────────────────────────────
$regionMap = [ordered]@{
    "North America" = @("USA","Canada","Mexico")
    "Europe"        = @("UK","Germany","France")
    "Asia-Pacific"  = @("India","Japan","Australia")
    "Latin America" = @("Brazil","Argentina")
}
$regionKeys = @($regionMap.Keys)

# ── Names ───────────────────────────────────────────────────
$firstNames = @("James","Mary","John","Patricia","Robert","Jennifer","Michael","Linda","William","Barbara","David","Elizabeth","Richard","Susan","Joseph","Jessica","Thomas","Sarah","Charles","Karen","Christopher","Lisa","Daniel","Nancy","Matthew","Betty","Anthony","Margaret","Mark","Sandra","Donald","Ashley","Steven","Dorothy","Paul","Kimberly","Andrew","Emily","Joshua","Donna","Kenneth","Michelle","Kevin","Carol","Brian","Amanda","George","Melissa","Timothy","Deborah","Ronald","Stephanie","Edward","Rebecca","Jason","Sharon","Jeffrey","Laura","Ryan","Cynthia","Jacob","Kathleen","Gary","Amy","Nicholas","Angela","Eric","Shirley","Jonathan","Anna","Stephen","Brenda","Larry","Pamela","Justin","Emma","Scott","Nicole","Brandon","Helen","Benjamin","Samantha","Samuel","Katherine","Oliver","Sophie","Liam","Noah","Ava","Mason","Isabella","Ethan","Mia","Aiden","Charlotte","Lucas","Amelia","Jackson","Harper")

$lastNames = @("Smith","Johnson","Williams","Brown","Jones","Garcia","Miller","Davis","Rodriguez","Martinez","Hernandez","Lopez","Gonzalez","Wilson","Anderson","Thomas","Taylor","Moore","Jackson","Martin","Lee","Perez","Thompson","White","Harris","Sanchez","Clark","Ramirez","Lewis","Robinson","Walker","Young","Allen","King","Wright","Scott","Torres","Nguyen","Hill","Flores","Green","Adams","Nelson","Baker","Hall","Rivera","Campbell","Mitchell","Carter","Roberts","Gomez","Phillips","Evans","Turner","Diaz","Parker","Cruz","Edwards","Collins","Reyes","Stewart","Morris","Morales","Murphy","Cook","Rogers","Gutierrez","Ortiz","Morgan","Cooper","Peterson","Bailey","Reed","Kelly","Howard","Ramos","Kim","Cox","Ward","Richardson","Watson","Brooks","Chavez","Wood","James","Bennett","Gray","Mendoza","Ruiz","Hughes","Price","Alvarez","Castillo","Sanders","Patel","Myers","Long","Ross","Foster","Jimenez","Sharma","Singh","Kumar","Zhang","Wang","Chen","Tanaka","Yamamoto","Silva","Santos")

# ── Seasonal weights (Jan→Dec, Q4 peaks) ───────────────────
$monthWeights = @(60,55,65,70,75,82,88,82,76,92,105,125)

# ── Build rows ──────────────────────────────────────────────
$csvRows  = [System.Collections.Generic.List[string]]::new()
$jsRows   = [System.Collections.Generic.List[string]]::new()

$csvRows.Add("Order ID,Order Date,Customer Name,Product,Category,Quantity,Unit Price,Revenue,Region,Country")
$jsRows.Add("// Sample Sales Data — Auto-generated for Sales & Revenue Analysis Dashboard")
$jsRows.Add("// 500 orders | Jan 2024 – Dec 2024 | All data is synthetic/sample data")
$jsRows.Add("window.SALES_DATA = [")

$totalWeight = ($monthWeights | Measure-Object -Sum).Sum

for ($i = 1; $i -le 500; $i++) {
    $orderId = "ORD-" + $i.ToString("00000")

    # Seasonal month selection
    $rw = $random.Next(0, $totalWeight)
    $cum = 0; $month = 1
    for ($m = 0; $m -lt 12; $m++) {
        $cum += $monthWeights[$m]
        if ($rw -lt $cum) { $month = $m + 1; break }
    }
    $dim  = [datetime]::DaysInMonth(2024, $month)
    $day  = $random.Next(1, $dim + 1)
    $date = "2024-{0:D2}-{1:D2}" -f $month, $day

    $fn   = $firstNames[$random.Next(0,$firstNames.Count)]
    $ln   = $lastNames[$random.Next(0,$lastNames.Count)]
    $name = "$fn $ln"

    $prod   = $products[$random.Next(0,$products.Count)]
    $qty    = $random.Next(1,9)
    $price  = [Math]::Round($prod.lo + ($random.NextDouble() * ($prod.hi - $prod.lo)), 2)
    $rev    = [Math]::Round($qty * $price, 2)

    $region   = $regionKeys[$random.Next(0,$regionKeys.Count)]
    $ctries   = $regionMap[$region]
    $country  = $ctries[$random.Next(0,$ctries.Count)]

    # CSV
    $csvRows.Add("`"$orderId`",`"$date`",`"$name`",`"$($prod.p)`",`"$($prod.c)`",$qty,$price,$rev,`"$region`",`"$country`"")

    # JS
    $comma = if ($i -lt 500) { "," } else { "" }
    $jsRows.Add("  {`"orderId`":`"$orderId`",`"orderDate`":`"$date`",`"customerName`":`"$name`",`"product`":`"$($prod.p)`",`"category`":`"$($prod.c)`",`"quantity`":$qty,`"unitPrice`":$price,`"revenue`":$rev,`"region`":`"$region`",`"country`":`"$country`"}$comma")
}

$jsRows.Add("];")

# ── Write files ─────────────────────────────────────────────
$csvRows | Set-Content -Path "$workDir\Sales_Data.csv" -Encoding UTF8
Write-Host "✅ Sales_Data.csv generated — $($csvRows.Count - 1) rows"

$jsRows | Set-Content -Path "$workDir\js\sales_data.js" -Encoding UTF8
Write-Host "✅ js/sales_data.js generated"

Write-Host "`n🎉 Data generation complete! Files ready in: $workDir"
