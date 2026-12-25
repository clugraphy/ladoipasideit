'use client'

import { ChartLine, Crown, Eye, FileText, PartyPopper, Pizza, ShoppingBasket } from 'lucide-react'
import {
    AlphaIcon as BaseAlphaIcon,
    BetaIcon as BaseBetaIcon,
    GammaIcon as BaseGammaIcon,
    DeltaIcon as BaseDeltaIcon,
} from '@/app/projects/images/project-icons'

export function AlphaIcon() {
    return <BaseAlphaIcon />
}

export function BetaIcon() {
    return <BaseBetaIcon />
}

export function GammaIcon() {
    return <BaseGammaIcon />
}

export function DeltaIcon() {
    return <BaseDeltaIcon />
}

export function PizzaIcon() {
    return <Pizza className="w-12 h-12 mb-4 text-primary" />
}

export function StreamerIcon() {
    return <PartyPopper className="w-12 h-12 mb-4 text-primary" />
}

export function DashboardIcon() {
    return <ChartLine className="w-12 h-12 mb-4 text-primary" />
}

export function ChessIcon() {
    return <Crown className="w-12 h-12 mb-4 text-primary" />
}

export function QuoteIcon() {
    return <FileText className="w-12 h-12 mb-4 text-primary" />
}

export function SquintIcon() {
    return <Eye className="w-12 h-12 mb-4 text-primary" />
}

export function GroceryIcon() {
    return <ShoppingBasket className="w-12 h-12 mb-4 text-primary" />
}
