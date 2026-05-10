package net.ayoub.digitalbanking.repositories;

import net.ayoub.digitalbanking.entities.AppUser;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AppUserRepository extends JpaRepository<AppUser, Long> {
    AppUser findByUsername(String username);
}
