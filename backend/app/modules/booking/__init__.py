"""booking module: patients book tokens; hospitals see and update them.

Named "booking" (not "tokens") so it isn't confused with login tokens in Level 2.

Owns tables: patients, tokens
Issues: BE-5 doctor list for patients (#7), BE-6 (#8), BE-7 (#9);
        Level 2: "now serving" live screen L2-6 (#26)
Uses: doctors (get_doctor, list_doctors_for_hospital, is_open_now),
      hospitals (get_current_hospital)

Offers to other modules: nothing yet. Nothing imports booking, which keeps it on top.
"""
