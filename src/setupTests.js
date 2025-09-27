<GITHUB
    click={+click}
    href="https://github.com/kranklee"   // 👈 buraya kendi GitHub profil linkini yaz
    target="_blank"
    rel="noreferrer"
>
    <motion.h2
        initial={{
            y: -200,
            transition: { type: "spring", duration: 1.5, delay: 1 },
        }}
        animate={{
            y: 0,
            transition: { type: "spring", duration: 1.5, delay: 1 },
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
    >
        GitHub
    </motion.h2>
</GITHUB>
