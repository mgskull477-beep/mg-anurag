import React from 'react';

export const MenuIcon = ({ className }: { className?: string }) => (
  <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"></path></svg>
);

export const PlayIcon = ({ className }: { className?: string }) => (
  <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"></path></svg>
);

export const SearchIcon = ({ className }: { className?: string }) => (
  <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path></svg>
);

export const HeartIcon = ({ className, filled }: { className?: string, filled?: boolean }) => (
  <svg className={className} stroke="currentColor" fill={filled ? "currentColor" : "none"} strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
);

export const HomeIcon = ({ className }: { className?: string }) => (
  <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg>
);

export const ArrowLeftIcon = ({ className }: { className?: string }) => (
  <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"></path></svg>
);

export const VideoIcon = ({ className }: { className?: string }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>
);

export const NoteIcon = ({ className }: { className?: string }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
);

export const DppIcon = ({ className }: { className?: string }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
);

export const CalendarIcon = ({ className }: { className?: string }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);

export const WatchIcon = ({ className }: { className?: string }) => (
 <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z"></path><path d="M686.7 534.5L438.6 690.9c-10.3 6.5-23.8-1.9-23.8-13.9V347.4c0-12 13.5-20.4 23.8-13.9l248.1 156.4c10.5 6.6 10.5 21.2 0 27.6z"></path></svg>
);

export const DiamondIcon = ({ className }: { className?: string }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"/><path d="M12.16 3l-8.72 8.72a.996.996 0 000 1.41L12.16 22 21 13.16V4.84L12.16 3zM13 19.33L5.67 12 13 4.67 20.33 12 13 19.33z"/></svg>
);

export const AppStoreIcon = ({ className }: { className?: string }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0V0z"/><path d="M14.04 7.2L12 2 9.96 7.2h4.08zM7.2 20l3.43-10.28-3.43 0L3.77 20h3.43zm9.6 0h3.43L16.8 9.72l-3.43 0L16.8 20z"/></svg>
);

export const DiscordIcon = ({ className }: { className?: string }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4464.8253-.618 1.2298-2.5844-.2893-5.3469-.2893-7.9228 0-.1716-.4046-.407-1.0045-.618-1.2298a.0741.0741 0 0 0-.0785-.0371 19.7913 19.7913 0 0 0-4.8851 1.5152.0691.0691 0 0 0-.0321.027c-1.8833 3.8434-2.4343 7.4249-2.288 11.024a.06.06 0 0 0 .02.0461c1.3735 1.0045 2.8715 1.7912 4.3809 2.4046a.0741.0741 0 0 0 .088-.0181c.319-.2412.618-.5012.8979-.7802a.0741.0741 0 0 0 .0105-.0841c-.0525-.0841-.105-.1682-.1575-.2522-.021-.0371-.021-.0741.0105-.1011a8.1744 8.1744 0 0 1-.9354-.4463.0741.0741 0 0 1-.0105-.0841c.211-.1472.4219-.304.618-.461a.0741.0741 0 0 1 .088-.0181c.9879.5292 2.0049 1.0045 3.0314 1.4338a.08.08 0 0 0 .0985-.0461 7.733 7.733 0 0 0 .4312-1.7912.0741.0741 0 0 0-.0679-.0941c-.9669-.2142-1.9234-.48-2.8014-.7802a.0741.0741 0 0 1-.0321-.1011c.0105-.027.0321-.054.042-.0841a.0741.0741 0 0 1 .0679-.0371c.273.1102.5355.2102.7875.3192a.0741.0741 0 0 0 .088-.008c.599-.3943 1.1554-.8343 1.6798-1.3253a.0741.0741 0 0 0 .0105-.0841c-.042-.0651-.084-.1392-.126-.2042a.0741.0741 0 0 1 0-.1011c.189-.1372.378-.2732.567-.4046a.0741.0741 0 0 1 .088-.0181c.9564.4463 1.9548.8343 2.9613 1.1552a.0691.0691 0 0 0 .088-.0651c.021-.2412.042-.48.0525-.7202a.0741.0741 0 0 0-.0525-.0841c-1.04-.3292-2.058-.7093-2.9934-1.1552a.0741.0741 0 0 1-.042-.1111c.021-.027.042-.054.063-.0841a.0741.0741 0 0 1 .0785-.027c.2835.1102.567.2202.8505.3302a.0741.0741 0 0 0 .088-.008c.252-.1882.4935-.3853.7155-.5913a.0741.0741 0 0 0 .0105-.0841c-.0525-.0741-.105-.1472-.1575-.2212a.0741.0741 0 0 1 .0105-.1011c.211-.1472.4219-.304.618-.461a.0741.0741 0 0 1 .0985-.0181c1.019.5102 2.058.9514 3.0944 1.3253a.0741.0741 0 0 0 .0985-.0551c.0525-.4922.084-.9843.0945-1.4763a.0691.0691 0 0 0-.063-.0741c-2.0268-.3853-3.96-.9514-5.7357-1.6382a.0741.0741 0 0 1-.042-.1011c.0105-.027.021-.054.042-.0741a.0741.0741 0 0 1 .0785-.027c.3295.1472.659.294.978.4463a.0741.0741 0 0 0 .088-.0181c1.8058-1.1923 3.3248-2.6143 4.508-4.2192a.06.06 0 0 0 .0105-.0461c.211-1.8493.147-3.7254-.1575-5.5565a.0691.0691 0 0 0-.042-.0551zM8.02 15.3312c-.818 0-1.484-1.0045-1.484-2.2298s.666-2.2298 1.484-2.2298c.8285 0 1.4945 1.0045 1.484 2.2298.0105 1.2253-.6555 2.2298-1.484 2.2298zm7.9648 0c-.818 0-1.484-1.0045-1.484-2.2298s.666-2.2298 1.484-2.2298c.8285 0 1.4945 1.0045 1.484 2.2298.0105 1.2253-.6555 2.2298-1.484 2.2298z"></path></svg>
);

export const TelegramIcon = ({ className }: { className?: string }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="m20.665 3.717-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.615c.498-.303.953-.14.579.192l-8.533 7.701-1.21 4.465c.45.448 1.012.448 1.462.238l2.179-1.05 4.96 3.705c.924.555 1.57.267 1.799-.788l3.321-15.378c.243-1.156-.46-1.637-1.258-1.348z"></path></svg>
);

export const InstagramIcon = ({ className }: { className?: string }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z"></path></svg>
);

export const WhatsAppIcon = ({ className }: { className?: string }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.888-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01s-.521.074-.792.372c-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"></path></svg>
);

export const YouTubeIcon = ({ className }: { className?: string }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M21.582,6.186c-0.23-0.86-0.908-1.538-1.768-1.768C18.254,4,12,4,12,4S5.746,4,4.186,4.418 c-0.86,0.23-1.538,0.908-1.768,1.768C2,7.746,2,12,2,12s0,4.254,0.418,5.814c0.23,0.86,0.908,1.538,1.768,1.768 C5.746,20,12,20,12,20s6.254,0,7.814-0.418c0.861-0.23,1.538-0.908,1.768-1.768C22,16.254,22,12,22,12S22,7.746,21.582,6.186z M10,15.464V8.536L16,12L10,15.464z"></path></svg>
);

export const ChangeLogIcon = ({ className }: { className?: string }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0V0z"/><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 14h-8v-2h8v2zm0-4h-8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
);

export const ChevronRightIcon = ({ className }: { className?: string }) => (
    <svg className={className} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg>
);