// PageHeader Component - Reusable untuk semua halaman
export default function PageHeader({ 
    title,      
    breadcrumb, 
    children    
}) {
    // Jika breadcrumb string, split jadi array
    const breadcrumbItems = Array.isArray(breadcrumb) 
        ? breadcrumb 
        : breadcrumb.split(" / ").map(item => item.trim()).filter(Boolean);

    return (
        <div className="flex items-end justify-between gap-5 py-3">
            {/* BAGIAN KIRI: Title dan Breadcrumb */}
            <div className="flex flex-col gap-2">
                {/* title*/}
                <h1 className="text-3xl font-bold text-gray-800">{title}</h1>
                
                {/* breadcrumb*/}
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    {breadcrumbItems.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <span className={index === breadcrumbItems.length - 1 ? "text-gray-700" : ""}>
                                {item}
                            </span>
                            {index < breadcrumbItems.length - 1 && (
                                <span className="text-gray-400">/</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            
            
            {children && (
                <div className="flex-shrink-0">
                    {/* children */}
                    {children}
                </div>
            )}
        </div>
    );
}
