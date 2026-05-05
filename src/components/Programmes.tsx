const CheckIcon = ({ color }: { color: string }) => (
  <span className={`${color} mt-0.5 flex-shrink-0`}>✦</span>
)

export default function Programmes() {
  return (
    <section id="programmes" className="py-12 md:py-16 px-4 sm:px-8 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center mb-10 md:mb-14">
        <p className="text-coral font-black text-sm uppercase tracking-widest mb-2">What We Offer</p>
        <h2 className="text-3xl font-black text-navy">Our Three Core Programmes</h2>
        <p className="text-gray-500 text-sm font-semibold mt-2">Choose A, B, C — or enrol in All ABC</p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6 items-stretch">

        {/* ── Card A ── */}
        <div className="card-pink rounded-3xl p-7 flex flex-col shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 rounded-2xl bg-pink-400 text-white font-black text-lg flex items-center justify-center shadow flex-shrink-0">A</span>
            <span className="bg-pink-100 text-pink-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">Mon &amp; Thu</span>
          </div>
          <h3 className="text-xl font-black text-navy mb-1">Brain Builders Programme</h3>
          <p className="text-pink-500 font-bold text-xs mb-3">Strengthening thinking, logic, and problem-solving</p>
          <p className="text-gray-500 text-xs font-semibold leading-relaxed mb-5">
            A carefully designed programme that builds strong cognitive foundations through numbers, patterns, and logical thinking.
            Children engage in hands-on activities that naturally improve focus, memory, and analytical ability — without pressure.
          </p>

          <p className="text-[10px] font-black text-navy uppercase tracking-widest mb-2">What Children Experience</p>
          <ul className="space-y-1.5 mb-5">
            {['Develop number sense and mental maths', 'Build logical thinking and pattern recognition',
              'Learn problem-solving strategies', 'Explore early coding concepts',
              'Engage in creative building and construction'].map(item => (
              <li key={item} className="flex items-start gap-2 text-xs text-gray-600 font-semibold">
                <CheckIcon color="text-pink-400" />{item}
              </li>
            ))}
          </ul>

          <p className="text-[10px] font-black text-navy uppercase tracking-widest mb-2">Activities</p>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {['Abacus', 'Puzzle Lab', 'Memory Games', 'Pattern Recognition', 'Chess Foundations', 'Cognitive Exercises', 'Basic Coding', 'Lego Robotics'].map(a => (
              <span key={a} className="bg-pink-100 text-pink-700 text-[10px] font-bold px-2.5 py-1 rounded-full">{a}</span>
            ))}
          </div>

          <div className="mt-auto bg-pink-100 border border-pink-200 rounded-2xl px-4 py-3">
            <p className="text-[10px] font-black text-pink-600 uppercase tracking-widest mb-0.5">Outcome</p>
            <p className="text-xs text-pink-800 font-bold leading-snug">
              Children develop sharper thinking, better concentration, and the confidence to approach problems independently.
            </p>
          </div>
        </div>

        {/* ── Card B ── */}
        <div className="card-blue rounded-3xl p-7 flex flex-col shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 rounded-2xl bg-sky-400 text-white font-black text-lg flex items-center justify-center shadow flex-shrink-0">B</span>
            <span className="bg-sky-100 text-sky-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">Tue &amp; Fri</span>
          </div>
          <h3 className="text-xl font-black text-navy mb-1">Confidence &amp; Expression Programme</h3>
          <p className="text-sky-500 font-bold text-xs mb-3">Building confident, expressive, and creative individuals</p>
          <p className="text-gray-500 text-xs font-semibold leading-relaxed mb-5">
            A vibrant, nurturing programme that encourages children to express themselves freely through movement, music, storytelling, and art.
            It helps children feel comfortable being themselves — while building confidence in communication and social interaction.
          </p>

          <p className="text-[10px] font-black text-navy uppercase tracking-widest mb-2">What Children Experience</p>
          <ul className="space-y-1.5 mb-5">
            {['Improve verbal and non-verbal communication', 'Explore creativity and self-expression',
              'Gain confidence in speaking and performing', 'Express emotions through art and movement'].map(item => (
              <li key={item} className="flex items-start gap-2 text-xs text-gray-600 font-semibold">
                <CheckIcon color="text-sky-400" />{item}
              </li>
            ))}
          </ul>

          <p className="text-[10px] font-black text-navy uppercase tracking-widest mb-2">Activities</p>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {['Dance & Free Style', 'Music & Rhythm', 'Story Enactment', 'Public Speaking', 'Art & Craft'].map(a => (
              <span key={a} className="bg-sky-100 text-sky-700 text-[10px] font-bold px-2.5 py-1 rounded-full">{a}</span>
            ))}
          </div>

          <div className="mt-auto bg-sky-100 border border-sky-200 rounded-2xl px-4 py-3">
            <p className="text-[10px] font-black text-sky-600 uppercase tracking-widest mb-0.5">Outcome</p>
            <p className="text-xs text-sky-800 font-bold leading-snug">
              Children become more confident, expressive, and comfortable in sharing their thoughts and ideas.
            </p>
          </div>
        </div>

        {/* ── Card C ── */}
        <div className="card-green rounded-3xl p-7 flex flex-col shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 rounded-2xl bg-green-500 text-white font-black text-lg flex items-center justify-center shadow flex-shrink-0">C</span>
            <span className="bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">Wed &amp; Sat</span>
          </div>
          <h3 className="text-xl font-black text-navy mb-1">Movement &amp; Sports Foundation</h3>
          <p className="text-green-600 font-bold text-xs mb-3">Developing coordination, fitness, and discipline</p>
          <p className="text-gray-500 text-xs font-semibold leading-relaxed mb-5">
            An active and engaging programme focused on physical development, coordination, and overall fitness.
            Through structured play and movement, children build strength, balance, and discipline — while enjoying every session.
          </p>

          <p className="text-[10px] font-black text-navy uppercase tracking-widest mb-2">What Children Experience</p>
          <ul className="space-y-1.5 mb-5">
            {['Develop motor skills and coordination', 'Improve balance and body control',
              'Learn team participation and discipline', 'Build agility and physical endurance'].map(item => (
              <li key={item} className="flex items-start gap-2 text-xs text-gray-600 font-semibold">
                <CheckIcon color="text-green-500" />{item}
              </li>
            ))}
          </ul>

          <p className="text-[10px] font-black text-navy uppercase tracking-widest mb-2">Activities</p>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {['Kicking & Dribbling', 'Throwing & Catching', 'Karate', 'Balance Beams', 'Coordination Drills', 'Obstacle Courses', 'Agility Ladders'].map(a => (
              <span key={a} className="bg-green-100 text-green-700 text-[10px] font-bold px-2.5 py-1 rounded-full">{a}</span>
            ))}
          </div>

          <div className="mt-auto bg-green-100 border border-green-200 rounded-2xl px-4 py-3">
            <p className="text-[10px] font-black text-green-700 uppercase tracking-widest mb-0.5">Outcome</p>
            <p className="text-xs text-green-800 font-bold leading-snug">
              Children build strong physical foundations, better coordination, and healthy active habits for life.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
