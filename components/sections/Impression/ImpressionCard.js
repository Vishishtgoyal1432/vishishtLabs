import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ImpressionCard = ({ title, description, icon: Icon, href }) => {
    return (
        <Link
            href={href}
            className="group relative overflow-hidden flex min-h-[400px] flex-col rounded-[32px] border border-[#202020] bg-[#111111] p-8 transition-all duration-700 hover:-translate-y-2 hover:border-[#2563EB] hover:bg-[#151515]"
        >
            {/* Icon */}
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-[#0F1117]">
                <Icon
                    size={36}
                    className="text-[#3B82F6] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
                />
            </div>

            {/* Title */}
            <h3 className="mt-5 text-5xl font-semibold">
                {title}
            </h3>

          {/* Divider */}
<div className="mt-6 h-[2px] w-14 rounded-full bg-[#2563EB] transition-all duration-700 ease-out group-hover:w-20"></div>

            {/* Description */}
            <p className="mt-8 leading-8 text-zinc-400">
                {description}
            </p>

            {/* Bottom Link */}
            <div className="mt-5 flex items-center gap-2 font-medium text-[#3B82F6]">
                Explore
                <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-2"/>
                    </div>
                
        </Link>
    );
};

export default ImpressionCard;