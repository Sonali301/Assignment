import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white pt-16 md:pt-24 lg:pt-32 pb-16">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-50 rounded-[100%] blur-3xl opacity-50 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
            Empower Your Workforce with <span className="text-blue-600">Product & Data</span> Mastery
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Accredian Enterprise delivers cutting-edge upskilling programs designed to transform your teams and drive innovation at scale.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link 
              href="#book-demo" 
              className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 group"
            >
              Book a Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="#programs" 
              className="w-full sm:w-auto px-8 py-3.5 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
            >
              <PlayCircle className="w-5 h-5 text-gray-500" />
              Explore Programs
            </Link>
          </div>
        </div>

        {/* Dashboard/App Mockup placeholder */}
        <div className="mt-16 relative max-w-5xl mx-auto rounded-xl shadow-2xl overflow-hidden border border-gray-100 bg-white">
          <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="bg-white relative p-6 md:p-10 flex flex-col gap-6">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-white pointer-events-none" />
            
            {/* Top Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
              {[
                { title: "Total Users", value: "14,592", trend: "+12%" },
                { title: "Completion Rate", value: "87.4%", trend: "+5%" },
                { title: "Active Cohorts", value: "24", trend: "Stable" },
                { title: "Avg. Score", value: "92/100", trend: "+2%" },
              ].map((stat, i) => (
                <div key={i} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-500 font-medium mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className={`text-xs mt-2 font-medium ${stat.trend.startsWith('+') ? 'text-green-600' : 'text-gray-400'}`}>
                    {stat.trend} from last month
                  </p>
                </div>
              ))}
            </div>

            {/* Main Chart Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
              <div className="lg:col-span-2 bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-semibold text-gray-900">Learning Progress Over Time</h3>
                  <div className="flex gap-2">
                    <div className="w-8 h-2 bg-gray-100 rounded" />
                    <div className="w-8 h-2 bg-gray-100 rounded" />
                  </div>
                </div>
                {/* Fake Bar Chart */}
                <div className="h-48 flex items-end gap-2 md:gap-4">
                  {[40, 60, 45, 80, 65, 90, 75, 100].map((height, i) => (
                    <div key={i} className="flex-1 bg-blue-100 rounded-t-sm relative group">
                      <div 
                        className="absolute bottom-0 w-full bg-blue-500 rounded-t-sm transition-all duration-1000"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Sidebar breakdown */}
              <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-6">Skill Acquisition</h3>
                  <div className="space-y-4">
                    {[
                      { skill: "Data Analytics", width: "85%" },
                      { skill: "Product Strategy", width: "70%" },
                      { skill: "Machine Learning", width: "55%" },
                      { skill: "Leadership", width: "90%" },
                    ].map((item, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">{item.skill}</span>
                          <span className="text-gray-900 font-medium">{item.width}</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full" style={{ width: item.width }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
